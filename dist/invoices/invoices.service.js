"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvoicesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const audit_log_service_1 = require("../audit-logs/audit-log.service");
let InvoicesService = class InvoicesService {
    constructor(prisma, audit) {
        this.prisma = prisma;
        this.audit = audit;
    }
    async findAll() {
        return this.prisma.invoice.findMany({
            include: { client: true, warehouse: true },
            orderBy: { date: 'desc' },
        });
    }
    async create(data, userId) {
        const { lines, ...header } = data;
        return this.prisma.$transaction(async (tx) => {
            const invoice = await tx.invoice.create({
                data: {
                    clientId: header.clientId,
                    warehouseId: header.warehouseId,
                    invoiceNumber: header.invoiceNumber,
                    subtotal: header.subtotal,
                    ...(header.date !== undefined ? { date: new Date(header.date) } : {}),
                    ...(header.notes !== undefined ? { notes: header.notes } : {}),
                    ...(header.status !== undefined ? { status: header.status } : {}),
                    ...(header.discountAmount !== undefined
                        ? { discountAmount: header.discountAmount }
                        : {}),
                    ...(header.discountType !== undefined
                        ? { discountType: header.discountType }
                        : {}),
                    discountValue: Number(header.discountValue) || 0,
                    grandTotal: Number(header.grandTotal) || 0,
                    paidAmount: Number(header.paidAmount) || 0,
                    remaining: Number(header.remaining) || 0,
                    lines: {
                        create: lines.map((l) => ({
                            productId: l.productId,
                            qty: Number(l.qty) || 0,
                            unitPrice: Number(l.unitPrice) || 0,
                            profitPerUnit: Number(l.profitPerUnit) || 0,
                            lineTotal: Number(l.lineTotal) || 0,
                        })),
                    },
                },
            });
            for (const line of lines) {
                const stock = await tx.warehouseStock.findUnique({
                    where: {
                        warehouseId_productId: {
                            warehouseId: header.warehouseId,
                            productId: line.productId,
                        },
                    },
                });
                const qtyToDeduct = Number(line.qty) || 0;
                if (!stock || stock.quantity < qtyToDeduct) {
                    throw new common_1.BadRequestException(`Insufficient stock for product ID ${line.productId} in the selected warehouse`);
                }
                await tx.warehouseStock.update({
                    where: { id: stock.id },
                    data: { quantity: { decrement: qtyToDeduct } },
                });
                await tx.stockMovement.create({
                    data: {
                        productId: line.productId,
                        fromWarehouseId: header.warehouseId,
                        quantity: qtyToDeduct,
                        type: 'OUT',
                        reason: `Invoice ${header.invoiceNumber}`,
                        referenceId: invoice.id,
                    },
                });
            }
            const remainingValue = Number(header.remaining) || 0;
            if (remainingValue > 0) {
                await tx.client.update({
                    where: { id: header.clientId },
                    data: { balance: { increment: remainingValue } },
                });
            }
            await this.audit.log(userId, 'CREATE', 'Invoice', invoice.id, invoice);
            return invoice;
        });
    }
    async void(id, userId) {
        return this.prisma.$transaction(async (tx) => {
            const invoice = await tx.invoice.findUnique({
                where: { id },
                include: { lines: true },
            });
            if (!invoice || invoice.status === 'voided')
                throw new common_1.BadRequestException('Invoice not found or already voided');
            await tx.invoice.update({ where: { id }, data: { status: 'voided' } });
            for (const line of invoice.lines) {
                await tx.warehouseStock.upsert({
                    where: {
                        warehouseId_productId: {
                            warehouseId: invoice.warehouseId,
                            productId: line.productId,
                        },
                    },
                    update: { quantity: { increment: line.qty } },
                    create: {
                        warehouseId: invoice.warehouseId,
                        productId: line.productId,
                        quantity: line.qty,
                    },
                });
                await tx.stockMovement.create({
                    data: {
                        productId: line.productId,
                        toWarehouseId: invoice.warehouseId,
                        quantity: line.qty,
                        type: 'IN',
                        reason: `Voided Invoice ${invoice.invoiceNumber}`,
                        referenceId: invoice.id,
                    },
                });
            }
            const remainingValue = Number(invoice.remaining) || 0;
            if (remainingValue > 0) {
                await tx.client.update({
                    where: { id: invoice.clientId },
                    data: { balance: { decrement: remainingValue } },
                });
            }
            await this.audit.log(userId, 'VOID', 'Invoice', invoice.id, {
                reason: 'System Void',
            });
            return invoice;
        });
    }
};
exports.InvoicesService = InvoicesService;
exports.InvoicesService = InvoicesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        audit_log_service_1.AuditLogService])
], InvoicesService);
//# sourceMappingURL=invoices.service.js.map