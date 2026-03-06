import { Injectable, Controller, Get, Query, UseGuards, Module } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { PrismaService } from '../prisma/prisma.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Permissions, PermissionsGuard } from '../auth/permission.guard';

@Injectable()
export class ReportsService {
    constructor(private prisma: PrismaService) { }

    private getDateRange(from?: string, to?: string) {
        const start = from ? new Date(`${from}T00:00:00.000`) : new Date('1970-01-01T00:00:00.000');
        const end = to ? new Date(`${to}T23:59:59.999`) : new Date();

        return {
            gte: Number.isNaN(start.getTime()) ? new Date('1970-01-01T00:00:00.000') : start,
            lte: Number.isNaN(end.getTime()) ? new Date() : end,
        };
    }

    async getSalesReport(from: string, to: string) {
        const dateRange = this.getDateRange(from, to);

        return this.prisma.invoice.findMany({
            where: {
                date: dateRange,
                status: { not: 'voided' },
            },
            include: { client: true },
            orderBy: { date: 'desc' }
        }).then(invs => invs.map(i => ({
            invoiceNumber: i.invoiceNumber,
            date: i.date,
            clientName: i.client.name,
            total: Number(i.grandTotal),
            paid: Number(i.paidAmount),
            remaining: Number(i.remaining),
            status: i.status
        })));
    }

    async getProductsReport() {
        return this.prisma.product.findMany({
            include: { category: true, stocks: { include: { warehouse: true } } }
        }).then(prods => {
            const flat: any[] = [];
            prods.forEach(p => {
                p.stocks.forEach(s => {
                    flat.push({
                        productName: p.nameEn,
                        category: p.category?.nameEn,
                        warehouse: s.warehouse.nameEn,
                        qty: s.quantity,
                        costPrice: Number(p.costPrice),
                        sellingPrice: Number(p.sellingPrice)
                    });
                });
            });
            return flat;
        });
    }

    async getProfitReport(from: string, to: string) {
        const dateRange = this.getDateRange(from, to);

        return this.prisma.invoiceLine.findMany({
            where: { invoice: { date: dateRange, status: { not: 'voided' } } },
            include: { product: true }
        }).then(lines => {
            // Group by product
            const map = new Map();
            lines.forEach(l => {
                const existing = map.get(l.productId) || { productName: l.product.nameEn, qtySold: 0, revenue: 0, cost: 0, profit: 0 };
                existing.qtySold += l.qty;
                existing.revenue += Number(l.lineTotal);
                existing.cost += Number(l.product.costPrice) * l.qty;
                existing.profit += Number(l.profitPerUnit) * l.qty;
                map.set(l.productId, existing);
            });
            return Array.from(map.values());
        });
    }

    async getDebtReport(type: 'client' | 'supplier', from?: string, to?: string) {
        const dateRange = this.getDateRange(from, to);

        if (type === 'client') {
            const invoices = await this.prisma.invoice.findMany({
                where: {
                    date: dateRange,
                    status: { not: 'voided' },
                },
                include: { client: true },
            });

            const summary = new Map<string, { name: string; totalInvoiced: number; totalPaid: number; debt: number }>();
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
        } else {
            const purchases = await this.prisma.purchase.findMany({
                where: {
                    date: dateRange,
                    status: { not: 'voided' },
                },
                include: { supplier: true },
            });

            const summary = new Map<string, { name: string; totalInvoiced: number; totalPaid: number; debt: number }>();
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
}

@ApiTags('Reports')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('reports')
export class ReportsController {
    constructor(private readonly service: ReportsService) { }

    @Get('sales') @Permissions('reports', 'view') getSales(@Query('from') from: string, @Query('to') to: string) { return this.service.getSalesReport(from, to); }
    @Get('products') @Permissions('reports', 'view') getProducts() { return this.service.getProductsReport(); }
    @Get('profit') @Permissions('reports', 'view') getProfit(@Query('from') from: string, @Query('to') to: string) { return this.service.getProfitReport(from, to); }
    @Get('client-debt') @Permissions('reports', 'view') getClientDebt(@Query('from') from?: string, @Query('to') to?: string) { return this.service.getDebtReport('client', from, to); }
    @Get('supplier-debt') @Permissions('reports', 'view') getSupplierDebt(@Query('from') from?: string, @Query('to') to?: string) { return this.service.getDebtReport('supplier', from, to); }
}

@Module({
    providers: [ReportsService],
    controllers: [ReportsController],
})
export class ReportsModule { }
