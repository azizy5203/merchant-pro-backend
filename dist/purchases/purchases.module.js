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
exports.PurchasesModule = exports.PurchasesController = exports.PurchasesService = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const prisma_service_1 = require("../prisma/prisma.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permission_guard_1 = require("../auth/permission.guard");
const audit_log_service_1 = require("../audit-logs/audit-log.service");
let PurchasesService = class PurchasesService {
    constructor(prisma, audit) {
        this.prisma = prisma;
        this.audit = audit;
    }
    async findAll() {
        return this.prisma.purchase.findMany({
            include: { supplier: true, warehouse: true },
            orderBy: { date: "desc" },
        });
    }
    async create(data, userId) {
        const { lines, ...header } = data;
        return this.prisma.$transaction(async (tx) => {
            const purchase = await tx.purchase.create({
                data: {
                    ...header,
                    grandTotal: Number(header.grandTotal) || 0,
                    remaining: Number(header.remaining) || 0,
                    paidAmount: Number(header.paidAmount) || 0,
                    lines: {
                        create: lines.map((l) => ({
                            productId: l.productId,
                            qty: Number(l.qty) || 0,
                            unitCost: Number(l.unitCost) || 0,
                            lineTotal: (Number(l.qty) || 0) * (Number(l.unitCost) || 0),
                        })),
                    },
                },
            });
            for (const line of lines) {
                await tx.warehouseStock.upsert({
                    where: {
                        warehouseId_productId: {
                            warehouseId: header.warehouseId,
                            productId: line.productId,
                        },
                    },
                    update: { quantity: { increment: Number(line.qty) || 0 } },
                    create: {
                        warehouseId: header.warehouseId,
                        productId: line.productId,
                        quantity: Number(line.qty) || 0,
                    },
                });
                await tx.product.update({
                    where: { id: line.productId },
                    data: { costPrice: Number(line.unitCost) || 0 },
                });
                await tx.stockMovement.create({
                    data: {
                        productId: line.productId,
                        toWarehouseId: header.warehouseId,
                        quantity: Number(line.qty) || 0,
                        type: "IN",
                        reason: `Purchase ${header.invoiceNumber}`,
                        referenceId: purchase.id,
                    },
                });
            }
            const remainingValue = Number(header.remaining) || 0;
            if (remainingValue > 0) {
                await tx.supplier.update({
                    where: { id: header.supplierId },
                    data: { balance: { increment: remainingValue } },
                });
            }
            await this.audit.log(userId, "CREATE", "Purchase", purchase.id, purchase);
            return purchase;
        });
    }
    async void(id, userId) {
        return this.prisma.$transaction(async (tx) => {
            const purchase = await tx.purchase.findUnique({
                where: { id },
                include: { lines: true },
            });
            if (!purchase || purchase.status === "voided")
                throw new common_1.BadRequestException("Purchase not found or already voided");
            await tx.purchase.update({ where: { id }, data: { status: "voided" } });
            for (const line of purchase.lines) {
                const stock = await tx.warehouseStock.findUnique({
                    where: {
                        warehouseId_productId: {
                            warehouseId: purchase.warehouseId,
                            productId: line.productId,
                        },
                    },
                });
                if (stock) {
                    await tx.warehouseStock.update({
                        where: { id: stock.id },
                        data: { quantity: { decrement: line.qty } },
                    });
                }
                await tx.stockMovement.create({
                    data: {
                        productId: line.productId,
                        fromWarehouseId: purchase.warehouseId,
                        quantity: line.qty,
                        type: "OUT",
                        reason: `Voided Purchase ${purchase.invoiceNumber}`,
                        referenceId: purchase.id,
                    },
                });
            }
            if (Number(purchase.remaining) > 0) {
                await tx.supplier.update({
                    where: { id: purchase.supplierId },
                    data: { balance: { decrement: Number(purchase.remaining) } },
                });
            }
            await this.audit.log(userId, "VOID", "Purchase", purchase.id, {
                reason: "System Void",
            });
            return purchase;
        });
    }
};
exports.PurchasesService = PurchasesService;
exports.PurchasesService = PurchasesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        audit_log_service_1.AuditLogService])
], PurchasesService);
let PurchasesController = class PurchasesController {
    constructor(service) {
        this.service = service;
    }
    async findAll() {
        return this.service.findAll();
    }
    async create(data, req) {
        return this.service.create(data, req.user?.id || "system");
    }
    async void(id, req) {
        return this.service.void(id, req.user?.id || "system");
    }
};
exports.PurchasesController = PurchasesController;
__decorate([
    (0, common_1.Get)(),
    (0, permission_guard_1.Permissions)("purchases", "view"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PurchasesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Post)(),
    (0, permission_guard_1.Permissions)("purchases", "create"),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], PurchasesController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(":id/void"),
    (0, permission_guard_1.Permissions)("purchases", "edit"),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PurchasesController.prototype, "void", null);
exports.PurchasesController = PurchasesController = __decorate([
    (0, swagger_1.ApiTags)("Purchase Invoices"),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permission_guard_1.PermissionsGuard),
    (0, common_1.Controller)("purchases"),
    __metadata("design:paramtypes", [PurchasesService])
], PurchasesController);
let PurchasesModule = class PurchasesModule {
};
exports.PurchasesModule = PurchasesModule;
exports.PurchasesModule = PurchasesModule = __decorate([
    (0, common_1.Module)({
        providers: [PurchasesService],
        controllers: [PurchasesController],
    })
], PurchasesModule);
//# sourceMappingURL=purchases.module.js.map