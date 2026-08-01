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
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const string_1 = require("../common/string");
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
                nameEn: rest.nameEn,
                nameAr: rest.nameAr,
                ...(rest.sku !== undefined ? { sku: rest.sku } : {}),
                ...(rest.categoryId !== undefined
                    ? { categoryId: rest.categoryId }
                    : {}),
                ...(rest.supplierId !== undefined
                    ? { supplierId: rest.supplierId }
                    : {}),
                unitId: rest.unitId,
                costPrice: rest.costPrice ?? 0,
                profitType: rest.profitType ?? 'amount',
                profitValue: rest.profitValue ?? 0,
                sellingPrice: rest.sellingPrice ?? 0,
                ...(rest.status !== undefined ? { status: rest.status } : {}),
                stocks: stocks?.length
                    ? {
                        create: stocks.map((s) => ({
                            warehouseId: s.warehouseId,
                            quantity: s.quantity,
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
            await tx.product.update({
                where: { id },
                data: {
                    ...(rest.nameEn !== undefined ? { nameEn: rest.nameEn } : {}),
                    ...(rest.nameAr !== undefined ? { nameAr: rest.nameAr } : {}),
                    ...(rest.sku !== undefined ? { sku: rest.sku } : {}),
                    ...(rest.categoryId !== undefined
                        ? { categoryId: rest.categoryId }
                        : {}),
                    ...(rest.supplierId !== undefined
                        ? { supplierId: rest.supplierId }
                        : {}),
                    ...(rest.unitId !== undefined ? { unitId: rest.unitId } : {}),
                    ...(rest.costPrice !== undefined
                        ? { costPrice: rest.costPrice }
                        : {}),
                    ...(rest.profitType !== undefined
                        ? { profitType: rest.profitType }
                        : {}),
                    ...(rest.profitValue !== undefined
                        ? { profitValue: rest.profitValue }
                        : {}),
                    ...(rest.sellingPrice !== undefined
                        ? { sellingPrice: rest.sellingPrice }
                        : {}),
                    ...(rest.status !== undefined ? { status: rest.status } : {}),
                },
            });
            if (stocks) {
                await tx.warehouseStock.deleteMany({ where: { productId: id } });
                if (stocks.length > 0) {
                    await tx.warehouseStock.createMany({
                        data: stocks.map((s) => ({
                            productId: id,
                            warehouseId: s.warehouseId,
                            quantity: s.quantity,
                        })),
                    });
                }
            }
            return tx.product.findUnique({
                where: { id },
                include: { stocks: true },
            });
        });
    }
    remove(id) {
        return this.prisma.product.delete({ where: { id } });
    }
    normalizeRow(row) {
        if (!row || typeof row !== 'object')
            return {};
        const labelMap = {
            NameEN: 'nameEn',
            NameAR: 'nameAr',
            SKU: 'sku',
            CostPrice: 'costPrice',
            ProfitValue: 'profitValue',
            SellingPrice: 'sellingPrice',
            UnitId: 'unitId',
            CategoryId: 'categoryId',
            SupplierId: 'supplierId',
        };
        const out = { ...row };
        for (const [label, key] of Object.entries(labelMap)) {
            if (out[label] !== undefined) {
                out[key] = out[label];
                delete out[label];
            }
        }
        return out;
    }
    async importBulk(rows) {
        const errors = [];
        let imported = 0;
        let defaultUnitId = null;
        for (let i = 0; i < rows.length; i++) {
            try {
                const row = this.normalizeRow(rows[i]);
                const nameEn = (0, string_1.toStringValue)(row.nameEn).trim();
                const nameAr = (0, string_1.toStringValue)(row.nameAr).trim();
                if (!nameEn || !nameAr) {
                    errors.push(`Row ${i + 1}: nameEn and nameAr are required`);
                    continue;
                }
                const sku = row.sku ? (0, string_1.toStringValue)(row.sku).trim() : null;
                if (!row.unitId && !defaultUnitId) {
                    const unit = await this.prisma.unit.findFirst();
                    defaultUnitId =
                        unit?.id ||
                            (await this.prisma.unit.create({
                                data: { nameEn: 'Piece', nameAr: 'قطعة' },
                            })).id;
                }
                const data = {
                    nameEn,
                    nameAr,
                    ...(sku ? { sku } : {}),
                    ...(row.categoryId
                        ? { categoryId: (0, string_1.toStringValue)(row.categoryId) }
                        : {}),
                    ...(row.supplierId
                        ? { supplierId: (0, string_1.toStringValue)(row.supplierId) }
                        : {}),
                    unitId: row.unitId ? (0, string_1.toStringValue)(row.unitId) : defaultUnitId,
                    costPrice: Number(row.costPrice) || 0,
                    profitType: row.profitType ? (0, string_1.toStringValue)(row.profitType) : 'amount',
                    profitValue: Number(row.profitValue) || 0,
                    sellingPrice: Number(row.sellingPrice) || 0,
                    status: true,
                };
                if (sku) {
                    await this.prisma.product.upsert({
                        where: { sku },
                        update: data,
                        create: data,
                    });
                }
                else {
                    await this.prisma.product.create({ data });
                }
                imported++;
            }
            catch (e) {
                const message = e instanceof Error ? e.message : 'Unknown error';
                errors.push(`Row ${i + 1}: ${message}`);
            }
        }
        return { imported, errors };
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ProductsService);
//# sourceMappingURL=products.service.js.map