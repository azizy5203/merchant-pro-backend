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
exports.DashboardService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const date_fns_1 = require("date-fns");
let DashboardService = class DashboardService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getKPI() {
        const now = new Date();
        const start = (0, date_fns_1.startOfMonth)(now);
        const end = (0, date_fns_1.endOfMonth)(now);
        const sales = await this.prisma.invoice.aggregate({
            where: { date: { gte: start, lte: end }, status: { not: 'voided' } },
            _sum: { grandTotal: true },
        });
        const purchases = await this.prisma.purchase.aggregate({
            where: { date: { gte: start, lte: end }, status: { not: 'voided' } },
            _sum: { grandTotal: true },
        });
        const profit = await this.prisma.invoiceLine.aggregate({
            where: {
                invoice: { date: { gte: start, lte: end }, status: { not: 'voided' } },
            },
            _sum: { profitPerUnit: true },
        });
        const clientDebt = await this.prisma.client.aggregate({
            _sum: { balance: true },
        });
        const supplierDebt = await this.prisma.supplier.aggregate({
            _sum: { balance: true },
        });
        const activeClients = await this.prisma.client.count({
            where: { status: true },
        });
        const pendingDisbursements = await this.prisma.disbursement.count({
            where: { status: 'pending' },
        });
        return {
            totalSales: Number(sales._sum.grandTotal || 0),
            totalPurchases: Number(purchases._sum.grandTotal || 0),
            totalProfit: Number(profit._sum.profitPerUnit || 0),
            activeClients,
            clientDebt: Number(clientDebt._sum.balance || 0),
            supplierDebt: Number(supplierDebt._sum.balance || 0),
            pendingDisbursements,
        };
    }
    getSalesChart() {
        return [
            { date: '2023-10-01', sales: 4000, profit: 2400 },
            { date: '2023-10-02', sales: 3000, profit: 1398 },
            { date: '2023-10-03', sales: 2000, profit: 9800 },
        ];
    }
    async getTopProducts() {
        return this.prisma.invoiceLine
            .groupBy({
            by: ['productId'],
            _sum: { qty: true },
            orderBy: { _sum: { qty: 'desc' } },
            take: 5,
        })
            .then(async (groups) => {
            return Promise.all(groups.map(async (g) => {
                const p = await this.prisma.product.findUnique({
                    where: { id: g.productId },
                });
                return { name: p?.nameEn, unitsSold: g._sum.qty };
            }));
        });
    }
    async getLowStock() {
        return this.prisma.warehouseStock
            .findMany({
            where: { quantity: { lte: 10 } },
            include: { product: true, warehouse: true },
            take: 10,
        })
            .then((stocks) => stocks.map((s) => ({
            productName: s.product.nameEn,
            warehouseName: s.warehouse.nameEn,
            qty: s.quantity,
        })));
    }
    async getRecentSales() {
        return this.prisma.invoice
            .findMany({
            take: 10,
            orderBy: { date: 'desc' },
            include: { client: true },
        })
            .then((invs) => invs.map((i) => ({
            ...i,
            clientName: i.client.name,
        })));
    }
    async getPendingInvoices() {
        return this.prisma.invoice
            .findMany({
            where: { status: 'pending', remaining: { gt: 0 } },
            include: { client: true },
            orderBy: { date: 'asc' },
            take: 10,
        })
            .then((invs) => invs.map((i) => ({
            clientName: i.client.name,
            totalPending: Number(i.remaining),
            daysOverdue: Math.floor((new Date().getTime() - i.date.getTime()) / (1000 * 3600 * 24)),
        })));
    }
    async getTopClients() {
        return this.prisma.invoice
            .groupBy({
            by: ['clientId'],
            _sum: { paidAmount: true },
            orderBy: { _sum: { paidAmount: 'desc' } },
            take: 5,
        })
            .then(async (groups) => {
            return Promise.all(groups.map(async (g) => {
                const c = await this.prisma.client.findUnique({
                    where: { id: g.clientId },
                });
                return { name: c?.name, value: Number(g._sum.paidAmount || 0) };
            }));
        });
    }
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DashboardService);
//# sourceMappingURL=dashboard.service.js.map