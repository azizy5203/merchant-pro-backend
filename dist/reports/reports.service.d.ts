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
export declare class ReportsService {
    private prisma;
    constructor(prisma: PrismaService);
    private getDateRange;
    getSalesReport(from?: string, to?: string): Promise<{
        invoiceNumber: string;
        date: Date;
        clientName: string;
        total: number;
        paid: number;
        remaining: number;
        status: string;
    }[]>;
    getProductsReport(): Promise<ProductRow[]>;
    getProfitReport(from?: string, to?: string): Promise<ProfitRow[]>;
    getDebtReport(type: 'client' | 'supplier', from?: string, to?: string): Promise<DebtRow[]>;
}
