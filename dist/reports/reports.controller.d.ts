import { ReportsService } from './reports.service';
export declare class ReportsController {
    private readonly service;
    constructor(service: ReportsService);
    getSales(from?: string, to?: string): Promise<{
        invoiceNumber: string;
        date: Date;
        clientName: string;
        total: number;
        paid: number;
        remaining: number;
        status: string;
    }[]>;
    getProducts(): Promise<import("./reports.service").ProductRow[]>;
    getProfit(from?: string, to?: string): Promise<import("./reports.service").ProfitRow[]>;
    getClientDebt(from?: string, to?: string): Promise<import("./reports.service").DebtRow[]>;
    getSupplierDebt(from?: string, to?: string): Promise<import("./reports.service").DebtRow[]>;
}
