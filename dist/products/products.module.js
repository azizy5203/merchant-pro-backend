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
exports.ProductsModule = exports.ProductsController = exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const prisma_service_1 = require("../prisma/prisma.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permission_guard_1 = require("../auth/permission.guard");
let ProductsService = class ProductsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    findAll() {
        return this.prisma.product.findMany({
            include: { category: true, unit: true, supplier: true, stocks: true },
        });
    }
    findOne(id) {
        return this.prisma.product.findUnique({
            where: { id },
            include: {
                category: true,
                unit: true,
                stocks: { include: { warehouse: true } },
            },
        });
    }
    create(data) {
        const { stocks, ...rest } = data;
        return this.prisma.product.create({
            data: {
                ...rest,
                stocks: stocks?.length
                    ? {
                        create: stocks.map((s) => ({
                            warehouseId: s.warehouseId,
                            quantity: Number(s.quantity) || 0,
                        })),
                    }
                    : undefined,
            },
            include: { stocks: true },
        });
    }
    async update(id, data) {
        const { stocks, ...rest } = data;
        return this.prisma.$transaction(async (tx) => {
            const product = await tx.product.update({
                where: { id },
                data: rest,
            });
            if (stocks) {
                await tx.warehouseStock.deleteMany({ where: { productId: id } });
                if (stocks.length > 0) {
                    await tx.warehouseStock.createMany({
                        data: stocks.map((s) => ({
                            productId: id,
                            warehouseId: s.warehouseId,
                            quantity: Number(s.quantity) || 0,
                        })),
                    });
                }
            }
            return tx.product.findUnique({ where: { id }, include: { stocks: true } });
        });
    }
    remove(id) { return this.prisma.product.delete({ where: { id } }); }
    async importBulk(rows) {
        for (const row of rows) {
            await this.prisma.product.upsert({
                where: { sku: row.sku || 'N/A' },
                update: { ...row },
                create: {
                    ...row,
                    unitId: row.unitId || 'piece',
                    costPrice: parseFloat(row.costPrice) || 0,
                    sellingPrice: parseFloat(row.sellingPrice) || 0,
                }
            });
        }
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ProductsService);
let ProductsController = class ProductsController {
    constructor(service) {
        this.service = service;
    }
    findAll() { return this.service.findAll(); }
    findOne(id) { return this.service.findOne(id); }
    create(data) { return this.service.create(data); }
    update(id, data) { return this.service.update(id, data); }
    remove(id) { return this.service.remove(id); }
    importBulk(body) { return this.service.importBulk(body.rows); }
};
exports.ProductsController = ProductsController;
__decorate([
    (0, common_1.Get)(),
    (0, permission_guard_1.Permissions)('products', 'view'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, permission_guard_1.Permissions)('products', 'view'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    (0, permission_guard_1.Permissions)('products', 'create'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, permission_guard_1.Permissions)('products', 'edit'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, permission_guard_1.Permissions)('products', 'delete'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)('import'),
    (0, permission_guard_1.Permissions)('products', 'import'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "importBulk", null);
exports.ProductsController = ProductsController = __decorate([
    (0, swagger_1.ApiTags)('Products'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permission_guard_1.PermissionsGuard),
    (0, common_1.Controller)('products'),
    __metadata("design:paramtypes", [ProductsService])
], ProductsController);
let ProductsModule = class ProductsModule {
};
exports.ProductsModule = ProductsModule;
exports.ProductsModule = ProductsModule = __decorate([
    (0, common_1.Module)({
        providers: [ProductsService],
        controllers: [ProductsController],
    })
], ProductsModule);
//# sourceMappingURL=products.module.js.map