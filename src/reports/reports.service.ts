import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface ProductRow {
  productName: string;
  category: string | null;
  warehouse: string;
  qty: number;
  costPrice: number;
  sellingPrice: number;
}

export interface ProfitRow {
  productName: string;
  qtySold: number;
  revenue: number;
  cost: number;
  profit: number;
}

export interface DebtRow {
  name: string;
  totalInvoiced: number;
  totalPaid: number;
  debt: number;
}

@Injectable()
export class ReportsService {
  constructor(private prisma: PrismaService) {}

  private getDateRange(from?: string, to?: string) {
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

  async getSalesReport(from?: string, to?: string) {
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
      .then((invs) =>
        invs.map((i) => ({
          invoiceNumber: i.invoiceNumber,
          date: i.date,
          clientName: i.client.name,
          total: Number(i.grandTotal),
          paid: Number(i.paidAmount),
          remaining: Number(i.remaining),
          status: i.status,
        })),
      );
  }

  async getProductsReport() {
    return this.prisma.product
      .findMany({
        include: { category: true, stocks: { include: { warehouse: true } } },
      })
      .then((prods) => {
        const flat: ProductRow[] = [];
        prods.forEach((p) => {
          p.stocks.forEach((s) => {
            flat.push({
              productName: p.nameEn,
              category: p.category?.nameEn ?? null,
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

  async getProfitReport(from?: string, to?: string) {
    const dateRange = this.getDateRange(from, to);

    return this.prisma.invoiceLine
      .findMany({
        where: { invoice: { date: dateRange, status: { not: 'voided' } } },
        include: { product: true },
      })
      .then((lines) => {
        // Group by product
        const map = new Map<string, ProfitRow>();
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

      const summary = new Map<string, DebtRow>();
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

      const summary = new Map<string, DebtRow>();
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
