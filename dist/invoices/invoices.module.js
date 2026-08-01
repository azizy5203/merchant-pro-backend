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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvoicesModule = exports.InvoicesController = exports.InvoicesService = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const prisma_service_1 = require("../prisma/prisma.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permission_guard_1 = require("../auth/permission.guard");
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
                    ...header,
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
let InvoicesController = class InvoicesController {
    constructor(service) {
        this.service = service;
    }
    findAll() {
        return this.service.findAll();
    }
    async create(data, req) {
        return this.service.create(data, req.user?.id || 'system');
    }
    async void(id, req) {
        return this.service.void(id, req.user?.id || 'system');
    }
};
exports.InvoicesController = InvoicesController;
__decorate([
    (0, common_1.Get)(),
    (0, permission_guard_1.Permissions)('invoices', 'view'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], InvoicesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Post)(),
    (0, permission_guard_1.Permissions)('invoices', 'create'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], InvoicesController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id/void'),
    (0, permission_guard_1.Permissions)('invoices', 'edit'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], InvoicesController.prototype, "void", null);
exports.InvoicesController = InvoicesController = __decorate([
    (0, swagger_1.ApiTags)('Invoices'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permission_guard_1.PermissionsGuard),
    (0, common_1.Controller)('invoices'),
    __metadata("design:paramtypes", [InvoicesService])
], InvoicesController);
let InvoicesModule = class InvoicesModule {
};
exports.InvoicesModule = InvoicesModule;
exports.InvoicesModule = InvoicesModule = __decorate([
    (0, common_1.Module)({
        providers: [InvoicesService],
        controllers: [InvoicesController],
    })
], InvoicesModule);
//# sourceMappingURL=invoices.module.js.map