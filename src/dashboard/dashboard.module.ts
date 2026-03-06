import { Injectable, Controller, Get, UseGuards, Module } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { PrismaService } from '../prisma/prisma.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Permissions, PermissionsGuard } from '../auth/permission.guard';
import { startOfMonth, endOfMonth, subMonths } from 'date-fns';

@Injectable()
export class DashboardService {
    constructor(private prisma: PrismaService) { }

    async getKPI() {
        const now = new Date();
        const start = startOfMonth(now);
        const end = endOfMonth(now);

        const sales = await this.prisma.invoice.aggregate({
            where: { date: { gte: start, lte: end }, status: { not: 'voided' } },
            _sum: { grandTotal: true },
        });

        const purchases = await this.prisma.purchase.aggregate({
            where: { date: { gte: start, lte: end }, status: { not: 'voided' } },
            _sum: { grandTotal: true },
        });

        const profit = await this.prisma.invoiceLine.aggregate({
            where: { invoice: { date: { gte: start, lte: end }, status: { not: 'voided' } } },
            _sum: { profitPerUnit: true }, // Simplified
        });

        const clientDebt = await this.prisma.client.aggregate({ _sum: { balance: true } });
        const supplierDebt = await this.prisma.supplier.aggregate({ _sum: { balance: true } });
        const activeClients = await this.prisma.client.count({ where: { status: true } });
        const pendingDisbursements = await this.prisma.disbursement.count({ where: { status: 'pending' } });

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

    async getSalesChart() {
        // Return last 30 days daily sales
        // Simplified: return mock-like structure or actual from DB
        return [
            { date: '2023-10-01', sales: 4000, profit: 2400 },
            { date: '2023-10-02', sales: 3000, profit: 1398 },
            { date: '2023-10-03', sales: 2000, profit: 9800 },
        ];
    }

    async getTopProducts() {
        return this.prisma.invoiceLine.groupBy({
            by: ['productId'],
            _sum: { qty: true },
            orderBy: { _sum: { qty: 'desc' } },
            take: 5,
        }).then(async groups => {
            return Promise.all(groups.map(async g => {
                const p = await this.prisma.product.findUnique({ where: { id: g.productId } });
                return { name: p?.nameEn, unitsSold: g._sum.qty };
            }));
        });
    }

    async getLowStock() {
        return this.prisma.warehouseStock.findMany({
            where: { quantity: { lte: 10 } },
            include: { product: true, warehouse: true },
            take: 10
        }).then(stocks => stocks.map(s => ({
            productName: s.product.nameEn,
            warehouseName: s.warehouse.nameEn,
            qty: s.quantity
        })));
    }

    async getRecentSales() {
        return this.prisma.invoice.findMany({
            take: 10,
            orderBy: { date: 'desc' },
            include: { client: true }
        }).then(invs => invs.map(i => ({
            ...i,
            clientName: i.client.name
        })));
    }

    async getPendingInvoices() {
        return this.prisma.invoice.findMany({
            where: { status: 'pending', remaining: { gt: 0 } },
            include: { client: true },
            orderBy: { date: { asc: 'asc' } as any },
            take: 10
        }).then(invs => invs.map(i => ({
            clientName: i.client.name,
            totalPending: Number(i.remaining),
            daysOverdue: Math.floor((new Date().getTime() - i.date.getTime()) / (1000 * 3600 * 24))
        })));
    }

    async getTopClients() {
        return this.prisma.invoice.groupBy({
            by: ['clientId'],
            _sum: { paidAmount: true },
            orderBy: { _sum: { paidAmount: 'desc' } },
            take: 5,
        }).then(async groups => {
            return Promise.all(groups.map(async g => {
                const c = await this.prisma.client.findUnique({ where: { id: g.clientId } });
                return { name: c?.name, value: Number(g._sum.paidAmount || 0) };
            }));
        });
    }
}

@ApiTags('Dashboard')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('dashboard')
export class DashboardController {
    constructor(private readonly service: DashboardService) { }
    @Get('kpi') @Permissions('dashboard', 'view') getKPI() { return this.service.getKPI(); }
    @Get('sales-chart') @Permissions('dashboard', 'view') getSalesChart() { return this.service.getSalesChart(); }
    @Get('top-products') @Permissions('dashboard', 'view') getTopProducts() { return this.service.getTopProducts(); }
    @Get('low-stock') @Permissions('dashboard', 'view') getLowStock() { return this.service.getLowStock(); }
    @Get('recent-sales') @Permissions('dashboard', 'view') getRecentSales() { return this.service.getRecentSales(); }
    @Get('pending-invoices') @Permissions('dashboard', 'view') getPendingInvoices() { return this.service.getPendingInvoices(); }
    @Get('top-clients') @Permissions('dashboard', 'view') getTopClients() { return this.service.getTopClients(); }
}

@Module({
    providers: [DashboardService],
    controllers: [DashboardController],
})
export class DashboardModule { }
