import { PrismaService } from '../prisma/prisma.service';
import { CreateSupplierDto, UpdateSupplierDto, SupplierImportRow } from './suppliers.dto';
import { ImportResult } from '../common/types';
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
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
    create(data: CreateSupplierDto): import(".prisma/client").Prisma.Prisma__SupplierClient<{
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
    update(id: string, data: UpdateSupplierDto): import(".prisma/client").Prisma.Prisma__SupplierClient<{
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
    importBulk(rows: SupplierImportRow[]): Promise<ImportResult>;
}
