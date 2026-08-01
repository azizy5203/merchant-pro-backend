import { PrismaService } from '../prisma/prisma.service';
export declare class SuppliersService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): import(".prisma/client").Prisma.PrismaPromise<{
        id: string;
        name: string;
        companyName: string | null;
        phone: string | null;
        email: string | null;
        address: string | null;
        city: string | null;
        notes: string | null;
        status: boolean;
        balance: import("@prisma/client/runtime/library").Decimal;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: string): import(".prisma/client").Prisma.Prisma__SupplierClient<{
        id: string;
        name: string;
        companyName: string | null;
        phone: string | null;
        email: string | null;
        address: string | null;
        city: string | null;
        notes: string | null;
        status: boolean;
        balance: import("@prisma/client/runtime/library").Decimal;
        createdAt: Date;
        updatedAt: Date;
    }, null, import("@prisma/client/runtime/library").DefaultArgs>;
    create(data: any): import(".prisma/client").Prisma.Prisma__SupplierClient<{
        id: string;
        name: string;
        companyName: string | null;
        phone: string | null;
        email: string | null;
        address: string | null;
        city: string | null;
        notes: string | null;
        status: boolean;
        balance: import("@prisma/client/runtime/library").Decimal;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, data: any): import(".prisma/client").Prisma.Prisma__SupplierClient<{
        id: string;
        name: string;
        companyName: string | null;
        phone: string | null;
        email: string | null;
        address: string | null;
        city: string | null;
        notes: string | null;
        status: boolean;
        balance: import("@prisma/client/runtime/library").Decimal;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__SupplierClient<{
        id: string;
        name: string;
        companyName: string | null;
        phone: string | null;
        email: string | null;
        address: string | null;
        city: string | null;
        notes: string | null;
        status: boolean;
        balance: import("@prisma/client/runtime/library").Decimal;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    getStatement(id: string): Promise<{
        invoices: {
            id: string;
            invoiceNumber: string;
            supplierId: string;
            warehouseId: string;
            date: Date;
            grandTotal: import("@prisma/client/runtime/library").Decimal;
            paidAmount: import("@prisma/client/runtime/library").Decimal;
            remaining: import("@prisma/client/runtime/library").Decimal;
            status: string;
            notes: string | null;
            createdAt: Date;
            updatedAt: Date;
        }[];
        totalDebt: number | import("@prisma/client/runtime/library").Decimal;
    }>;
    private normalizeRow;
    importBulk(rows: any[]): Promise<{
        imported: number;
        errors: string[];
    }>;
}
export declare class SuppliersController {
    private readonly service;
    constructor(service: SuppliersService);
    findAll(): import(".prisma/client").Prisma.PrismaPromise<{
        id: string;
        name: string;
        companyName: string | null;
        phone: string | null;
        email: string | null;
        address: string | null;
        city: string | null;
        notes: string | null;
        status: boolean;
        balance: import("@prisma/client/runtime/library").Decimal;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    getStatement(id: string): Promise<{
        invoices: {
            id: string;
            invoiceNumber: string;
            supplierId: string;
            warehouseId: string;
            date: Date;
            grandTotal: import("@prisma/client/runtime/library").Decimal;
            paidAmount: import("@prisma/client/runtime/library").Decimal;
            remaining: import("@prisma/client/runtime/library").Decimal;
            status: string;
            notes: string | null;
            createdAt: Date;
            updatedAt: Date;
        }[];
        totalDebt: number | import("@prisma/client/runtime/library").Decimal;
    }>;
    findOne(id: string): import(".prisma/client").Prisma.Prisma__SupplierClient<{
        id: string;
        name: string;
        companyName: string | null;
        phone: string | null;
        email: string | null;
        address: string | null;
        city: string | null;
        notes: string | null;
        status: boolean;
        balance: import("@prisma/client/runtime/library").Decimal;
        createdAt: Date;
        updatedAt: Date;
    }, null, import("@prisma/client/runtime/library").DefaultArgs>;
    create(data: any): import(".prisma/client").Prisma.Prisma__SupplierClient<{
        id: string;
        name: string;
        companyName: string | null;
        phone: string | null;
        email: string | null;
        address: string | null;
        city: string | null;
        notes: string | null;
        status: boolean;
        balance: import("@prisma/client/runtime/library").Decimal;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    importBulk(body: {
        rows: any[];
    }): Promise<{
        imported: number;
        errors: string[];
    }>;
    update(id: string, data: any): import(".prisma/client").Prisma.Prisma__SupplierClient<{
        id: string;
        name: string;
        companyName: string | null;
        phone: string | null;
        email: string | null;
        address: string | null;
        city: string | null;
        notes: string | null;
        status: boolean;
        balance: import("@prisma/client/runtime/library").Decimal;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__SupplierClient<{
        id: string;
        name: string;
        companyName: string | null;
        phone: string | null;
        email: string | null;
        address: string | null;
        city: string | null;
        notes: string | null;
        status: boolean;
        balance: import("@prisma/client/runtime/library").Decimal;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
}
export declare class SuppliersModule {
}
