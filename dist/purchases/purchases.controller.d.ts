import { PurchasesService } from './purchases.service';
import { CreatePurchaseDto } from './purchases.dto';
import { RequestWithUser } from '../common/types';
export declare class PurchasesController {
    private readonly service;
    constructor(service: PurchasesService);
    findAll(): Promise<({
        supplier: {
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
    })[]>;
    create(data: CreatePurchaseDto, req: RequestWithUser): Promise<{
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
    }>;
    void(id: string, req: RequestWithUser): Promise<{
        lines: {
            id: string;
            purchaseId: string;
            productId: string;
            qty: number;
            unitCost: import("@prisma/client/runtime/library").Decimal;
            lineTotal: import("@prisma/client/runtime/library").Decimal;
        }[];
    } & {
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
    }>;
}
