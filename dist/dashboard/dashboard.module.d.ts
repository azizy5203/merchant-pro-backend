import { PrismaService } from '../prisma/prisma.service';
export declare class DashboardService {
    private prisma;
    constructor(prisma: PrismaService);
    getKPI(): Promise<{
        totalSales: number;
        totalPurchases: number;
        totalProfit: number;
        activeClients: number;
        clientDebt: number;
        supplierDebt: number;
        pendingDisbursements: number;
    }>;
    getSalesChart(): Promise<{
        date: string;
        sales: number;
        profit: number;
    }[]>;
    getTopProducts(): Promise<{
        name: string;
        unitsSold: number;
    }[]>;
    getLowStock(): Promise<{
        productName: string;
        warehouseName: string;
        qty: number;
    }[]>;
    getRecentSales(): Promise<{
        clientName: string;
        client: {
            id: string;
            name: string;
            companyName: string | null;
            phone: string | null;
            email: string | null;
            address: string | null;
            city: string | null;
            clientType: string;
            notes: string | null;
            status: boolean;
            balance: import("@prisma/client/runtime/library").Decimal;
            createdAt: Date;
            updatedAt: Date;
        };
        id: string;
        invoiceNumber: string;
        clientId: string;
        warehouseId: string;
        date: Date;
        subtotal: import("@prisma/client/runtime/library").Decimal;
        discountAmount: import("@prisma/client/runtime/library").Decimal;
        discountType: string;
        discountValue: import("@prisma/client/runtime/library").Decimal;
        grandTotal: import("@prisma/client/runtime/library").Decimal;
        paidAmount: import("@prisma/client/runtime/library").Decimal;
        remaining: import("@prisma/client/runtime/library").Decimal;
        status: string;
        notes: string | null;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    getPendingInvoices(): Promise<{
        clientName: string;
        totalPending: number;
        daysOverdue: number;
    }[]>;
    getTopClients(): Promise<{
        name: string;
        value: number;
    }[]>;
}
export declare class DashboardController {
    private readonly service;
    constructor(service: DashboardService);
    getKPI(): Promise<{
        totalSales: number;
        totalPurchases: number;
        totalProfit: number;
        activeClients: number;
        clientDebt: number;
        supplierDebt: number;
        pendingDisbursements: number;
    }>;
    getSalesChart(): Promise<{
        date: string;
        sales: number;
        profit: number;
    }[]>;
    getTopProducts(): Promise<{
        name: string;
        unitsSold: number;
    }[]>;
    getLowStock(): Promise<{
        productName: string;
        warehouseName: string;
        qty: number;
    }[]>;
    getRecentSales(): Promise<{
        clientName: string;
        client: {
            id: string;
            name: string;
            companyName: string | null;
            phone: string | null;
            email: string | null;
            address: string | null;
            city: string | null;
            clientType: string;
            notes: string | null;
            status: boolean;
            balance: import("@prisma/client/runtime/library").Decimal;
            createdAt: Date;
            updatedAt: Date;
        };
        id: string;
        invoiceNumber: string;
        clientId: string;
        warehouseId: string;
        date: Date;
        subtotal: import("@prisma/client/runtime/library").Decimal;
        discountAmount: import("@prisma/client/runtime/library").Decimal;
        discountType: string;
        discountValue: import("@prisma/client/runtime/library").Decimal;
        grandTotal: import("@prisma/client/runtime/library").Decimal;
        paidAmount: import("@prisma/client/runtime/library").Decimal;
        remaining: import("@prisma/client/runtime/library").Decimal;
        status: string;
        notes: string | null;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    getPendingInvoices(): Promise<{
        clientName: string;
        totalPending: number;
        daysOverdue: number;
    }[]>;
    getTopClients(): Promise<{
        name: string;
        value: number;
    }[]>;
}
export declare class DashboardModule {
}
