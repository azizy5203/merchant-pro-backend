import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto, UpdateProductDto, ProductImportRow } from './products.dto';
import { ImportResult } from '../common/types';
export declare class ProductsService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Prisma.PrismaPromise<({
        category: {
            id: string;
            nameEn: string;
            nameAr: string;
            description: string | null;
            parentId: string | null;
            status: boolean;
            createdAt: Date;
            updatedAt: Date;
        } | null;
        unit: {
            id: string;
            nameEn: string;
            nameAr: string;
            createdAt: Date;
            updatedAt: Date;
        };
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
            balance: Prisma.Decimal;
            createdAt: Date;
            updatedAt: Date;
        } | null;
        stocks: {
            id: string;
            warehouseId: string;
            productId: string;
            quantity: number;
            updatedAt: Date;
        }[];
    } & {
        id: string;
        nameEn: string;
        nameAr: string;
        sku: string | null;
        categoryId: string | null;
        supplierId: string | null;
        unitId: string;
        costPrice: Prisma.Decimal;
        profitType: string;
        profitValue: Prisma.Decimal;
        sellingPrice: Prisma.Decimal;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
    findOne(id: string): Prisma.Prisma__ProductClient<({
        category: {
            id: string;
            nameEn: string;
            nameAr: string;
            description: string | null;
            parentId: string | null;
            status: boolean;
            createdAt: Date;
            updatedAt: Date;
        } | null;
        unit: {
            id: string;
            nameEn: string;
            nameAr: string;
            createdAt: Date;
            updatedAt: Date;
        };
        stocks: ({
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
            warehouseId: string;
            productId: string;
            quantity: number;
            updatedAt: Date;
        })[];
    } & {
        id: string;
        nameEn: string;
        nameAr: string;
        sku: string | null;
        categoryId: string | null;
        supplierId: string | null;
        unitId: string;
        costPrice: Prisma.Decimal;
        profitType: string;
        profitValue: Prisma.Decimal;
        sellingPrice: Prisma.Decimal;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    }) | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
    create(data: CreateProductDto): Prisma.Prisma__ProductClient<{
        stocks: {
            id: string;
            warehouseId: string;
            productId: string;
            quantity: number;
            updatedAt: Date;
        }[];
    } & {
        id: string;
        nameEn: string;
        nameAr: string;
        sku: string | null;
        categoryId: string | null;
        supplierId: string | null;
        unitId: string;
        costPrice: Prisma.Decimal;
        profitType: string;
        profitValue: Prisma.Decimal;
        sellingPrice: Prisma.Decimal;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, data: UpdateProductDto): Promise<({
        stocks: {
            id: string;
            warehouseId: string;
            productId: string;
            quantity: number;
            updatedAt: Date;
        }[];
    } & {
        id: string;
        nameEn: string;
        nameAr: string;
        sku: string | null;
        categoryId: string | null;
        supplierId: string | null;
        unitId: string;
        costPrice: Prisma.Decimal;
        profitType: string;
        profitValue: Prisma.Decimal;
        sellingPrice: Prisma.Decimal;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    }) | null>;
    remove(id: string): Prisma.Prisma__ProductClient<{
        id: string;
        nameEn: string;
        nameAr: string;
        sku: string | null;
        categoryId: string | null;
        supplierId: string | null;
        unitId: string;
        costPrice: Prisma.Decimal;
        profitType: string;
        profitValue: Prisma.Decimal;
        sellingPrice: Prisma.Decimal;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    private normalizeRow;
    importBulk(rows: ProductImportRow[]): Promise<ImportResult>;
}
