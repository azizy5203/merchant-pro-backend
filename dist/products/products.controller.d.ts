import { ProductsService } from './products.service';
import { CreateProductDto, UpdateProductDto, ProductImportRow } from './products.dto';
export declare class ProductsController {
    private readonly service;
    constructor(service: ProductsService);
    findAll(): import(".prisma/client").Prisma.PrismaPromise<({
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
            balance: import("@prisma/client/runtime/library").Decimal;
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
        costPrice: import("@prisma/client/runtime/library").Decimal;
        profitType: string;
        profitValue: import("@prisma/client/runtime/library").Decimal;
        sellingPrice: import("@prisma/client/runtime/library").Decimal;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
    findOne(id: string): import(".prisma/client").Prisma.Prisma__ProductClient<({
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
        costPrice: import("@prisma/client/runtime/library").Decimal;
        profitType: string;
        profitValue: import("@prisma/client/runtime/library").Decimal;
        sellingPrice: import("@prisma/client/runtime/library").Decimal;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    }) | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
    create(data: CreateProductDto): import(".prisma/client").Prisma.Prisma__ProductClient<{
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
        costPrice: import("@prisma/client/runtime/library").Decimal;
        profitType: string;
        profitValue: import("@prisma/client/runtime/library").Decimal;
        sellingPrice: import("@prisma/client/runtime/library").Decimal;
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
        costPrice: import("@prisma/client/runtime/library").Decimal;
        profitType: string;
        profitValue: import("@prisma/client/runtime/library").Decimal;
        sellingPrice: import("@prisma/client/runtime/library").Decimal;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    }) | null>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__ProductClient<{
        id: string;
        nameEn: string;
        nameAr: string;
        sku: string | null;
        categoryId: string | null;
        supplierId: string | null;
        unitId: string;
        costPrice: import("@prisma/client/runtime/library").Decimal;
        profitType: string;
        profitValue: import("@prisma/client/runtime/library").Decimal;
        sellingPrice: import("@prisma/client/runtime/library").Decimal;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    importBulk(body: {
        rows: ProductImportRow[];
    }): Promise<import("../common/types").ImportResult>;
}
