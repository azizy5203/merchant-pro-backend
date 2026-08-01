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
exports.ReportsModule = exports.ReportsController = exports.ReportsService = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const prisma_service_1 = require("../prisma/prisma.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permission_guard_1 = require("../auth/permission.guard");
let ReportsService = class ReportsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    getDateRange(from, to) {
        const start = from
            ? new Date(`${from}T00:00:00.000`)
            : new Date('1970-01-01T00:00:00.000');
        const end = to ? new Date(`${to}T23:59:59.999`) : new Date();
        return {
            gte: Number.isNaN(start.getTime())
                ? new Date('1970-01-01T00:00:00.000')
                : start,
            lte: Number.isNaN(end.getTime()) ? new Date() : end,
        };
    }
    async getSalesReport(from, to) {
        const dateRange = this.getDateRange(from, to);
        return this.prisma.invoice
            .findMany({
            where: {
                date: dateRange,
                status: { not: 'voided' },
            },
            include: { client: true },
            orderBy: { date: 'desc' },
        })
            .then((invs) => invs.map((i) => ({
            invoiceNumber: i.invoiceNumber,
            date: i.date,
            clientName: i.client.name,
            total: Number(i.grandTotal),
            paid: Number(i.paidAmount),
            remaining: Number(i.remaining),
            status: i.status,
        })));
    }
    async getProductsReport() {
        return this.prisma.product
            .findMany({
            include: { category: true, stocks: { include: { warehouse: true } } },
        })
            .then((prods) => {
            const flat = [];
            prods.forEach((p) => {
                p.stocks.forEach((s) => {
                    flat.push({
                        productName: p.nameEn,
                        category: p.category?.nameEn,
                        warehouse: s.warehouse.nameEn,
                        qty: s.quantity,
                        costPrice: Number(p.costPrice),
                        sellingPrice: Number(p.sellingPrice),
                    });
                });
            });
            return flat;
        });
    }
    async getProfitReport(from, to) {
        const dateRange = this.getDateRange(from, to);
        return this.prisma.invoiceLine
            .findMany({
            where: { invoice: { date: dateRange, status: { not: 'voided' } } },
            include: { product: true },
        })
            .then((lines) => {
            const map = new Map();
            lines.forEach((l) => {
                const existing = map.get(l.productId) || {
                    productName: l.product.nameEn,
                    qtySold: 0,
                    revenue: 0,
                    cost: 0,
                    profit: 0,
                };
                existing.qtySold += l.qty;
                existing.revenue += Number(l.lineTotal);
                existing.cost += Number(l.product.costPrice) * l.qty;
                existing.profit += Number(l.profitPerUnit) * l.qty;
                map.set(l.productId, existing);
            });
            return Array.from(map.values());
        });
    }
    async getDebtReport(type, from, to) {
        const dateRange = this.getDateRange(from, to);
        if (type === 'client') {
            const invoices = await this.prisma.invoice.findMany({
                where: {
                    date: dateRange,
                    status: { not: 'voided' },
                },
                include: { client: true },
            });
            const summary = new Map();
            invoices.forEach((inv) => {
                const existing = summary.get(inv.clientId) || {
                    name: inv.client.name,
                    totalInvoiced: 0,
                    totalPaid: 0,
                    debt: 0,
                };
                existing.totalInvoiced += Number(inv.grandTotal) || 0;
                existing.totalPaid += Number(inv.paidAmount) || 0;
                existing.debt += Number(inv.remaining) || 0;
                summary.set(inv.clientId, existing);
            });
            return Array.from(summary.values()).filter((row) => row.debt > 0);
        }
        else {
            const purchases = await this.prisma.purchase.findMany({
                where: {
                    date: dateRange,
                    status: { not: 'voided' },
                },
                include: { supplier: true },
            });
            const summary = new Map();
            purchases.forEach((purchase) => {
                const existing = summary.get(purchase.supplierId) || {
                    name: purchase.supplier.name,
                    totalInvoiced: 0,
                    totalPaid: 0,
                    debt: 0,
                };
                existing.totalInvoiced += Number(purchase.grandTotal) || 0;
                existing.totalPaid += Number(purchase.paidAmount) || 0;
                existing.debt += Number(purchase.remaining) || 0;
                summary.set(purchase.supplierId, existing);
            });
            return Array.from(summary.values()).filter((row) => row.debt > 0);
        }
    }
};
exports.ReportsService = ReportsService;
exports.ReportsService = ReportsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ReportsService);
let ReportsController = class ReportsController {
    constructor(service) {
        this.service = service;
    }
    getSales(from, to) {
        return this.service.getSalesReport(from, to);
    }
    getProducts() {
        return this.service.getProductsReport();
    }
    getProfit(from, to) {
        return this.service.getProfitReport(from, to);
    }
    getClientDebt(from, to) {
        return this.service.getDebtReport('client', from, to);
    }
    getSupplierDebt(from, to) {
        return this.service.getDebtReport('supplier', from, to);
    }
};
exports.ReportsController = ReportsController;
__decorate([
    (0, common_1.Get)('sales'),
    (0, permission_guard_1.Permissions)('reports', 'view'),
    __param(0, (0, common_1.Query)('from')),
    __param(1, (0, common_1.Query)('to')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], ReportsController.prototype, "getSales", null);
__decorate([
    (0, common_1.Get)('products'),
    (0, permission_guard_1.Permissions)('reports', 'view'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportsController.prototype, "getProducts", null);
__decorate([
    (0, common_1.Get)('profit'),
    (0, permission_guard_1.Permissions)('reports', 'view'),
    __param(0, (0, common_1.Query)('from')),
    __param(1, (0, common_1.Query)('to')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], ReportsController.prototype, "getProfit", null);
__decorate([
    (0, common_1.Get)('client-debt'),
    (0, permission_guard_1.Permissions)('reports', 'view'),
    __param(0, (0, common_1.Query)('from')),
    __param(1, (0, common_1.Query)('to')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], ReportsController.prototype, "getClientDebt", null);
__decorate([
    (0, common_1.Get)('supplier-debt'),
    (0, permission_guard_1.Permissions)('reports', 'view'),
    __param(0, (0, common_1.Query)('from')),
    __param(1, (0, common_1.Query)('to')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], ReportsController.prototype, "getSupplierDebt", null);
exports.ReportsController = ReportsController = __decorate([
    (0, swagger_1.ApiTags)('Reports'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permission_guard_1.PermissionsGuard),
    (0, common_1.Controller)('reports'),
    __metadata("design:paramtypes", [ReportsService])
], ReportsController);
let ReportsModule = class ReportsModule {
};
exports.ReportsModule = ReportsModule;
exports.ReportsModule = ReportsModule = __decorate([
    (0, common_1.Module)({
        providers: [ReportsService],
        controllers: [ReportsController],
    })
], ReportsModule);
//# sourceMappingURL=reports.module.js.map