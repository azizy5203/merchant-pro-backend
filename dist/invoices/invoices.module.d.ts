import { PrismaService } from '../prisma/prisma.service';
import { AuditLogService } from '../audit-logs/audit-log.service';
export declare class InvoicesService {
    private prisma;
    private audit;
    constructor(prisma: PrismaService, audit: AuditLogService);
    findAll(): Promise<({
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
        warehouse: {
            id: string;
            nameEn: string;
            nameAr: string;
            location: string | null;
            manager: string | null;
            notes: string | null;
            status: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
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
    })[]>;
    create(data: any, userId: string): Promise<{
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
    }>;
    void(id: string, userId: string): Promise<{
        lines: {
            id: string;
            invoiceId: string;
            productId: string;
            qty: number;
            unitPrice: import("@prisma/client/runtime/library").Decimal;
            profitPerUnit: import("@prisma/client/runtime/library").Decimal;
            lineTotal: import("@prisma/client/runtime/library").Decimal;
        }[];
    } & {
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
    }>;
}
export declare class InvoicesController {
    private readonly service;
    constructor(service: InvoicesService);
    findAll(): Promise<({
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
        warehouse: {
            id: string;
            nameEn: string;
            nameAr: string;
            location: string | null;
            manager: string | null;
            notes: string | null;
            status: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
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
    })[]>;
    create(data: any, req: any): Promise<{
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
    }>;
    void(id: string, req: any): Promise<{
        lines: {
            id: string;
            invoiceId: string;
            productId: string;
            qty: number;
            unitPrice: import("@prisma/client/runtime/library").Decimal;
            profitPerUnit: import("@prisma/client/runtime/library").Decimal;
            lineTotal: import("@prisma/client/runtime/library").Decimal;
        }[];
    } & {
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
    }>;
}
export declare class InvoicesModule {
}
