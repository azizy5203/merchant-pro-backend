import { PrismaService } from '../prisma/prisma.service';
export declare class ReportsService {
    private prisma;
    constructor(prisma: PrismaService);
    private getDateRange;
    getSalesReport(from: string, to: string): Promise<{
        invoiceNumber: string;
        date: Date;
        clientName: string;
        total: number;
        paid: number;
        remaining: number;
        status: string;
    }[]>;
    getProductsReport(): Promise<any[]>;
    getProfitReport(from: string, to: string): Promise<any[]>;
    getDebtReport(type: 'client' | 'supplier', from?: string, to?: string): Promise<{
        name: string;
        totalInvoiced: number;
        totalPaid: number;
        debt: number;
    }[]>;
}
export declare class ReportsController {
    private readonly service;
    constructor(service: ReportsService);
    getSales(from: string, to: string): Promise<{
        invoiceNumber: string;
        date: Date;
        clientName: string;
        total: number;
        paid: number;
        remaining: number;
        status: string;
    }[]>;
    getProducts(): Promise<any[]>;
    getProfit(from: string, to: string): Promise<any[]>;
    getClientDebt(from?: string, to?: string): Promise<{
        name: string;
        totalInvoiced: number;
        totalPaid: number;
        debt: number;
    }[]>;
    getSupplierDebt(from?: string, to?: string): Promise<{
        name: string;
        totalInvoiced: number;
        totalPaid: number;
        debt: number;
    }[]>;
}
export declare class ReportsModule {
}
