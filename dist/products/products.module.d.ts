import { PrismaService } from '../prisma/prisma.service';
export declare class ProductsService {
    private prisma;
    constructor(prisma: PrismaService);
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
        };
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
        };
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
    findOne(id: string): import(".prisma/client").Prisma.Prisma__ProductClient<{
        category: {
            id: string;
            nameEn: string;
            nameAr: string;
            description: string | null;
            parentId: string | null;
            status: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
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
    }, null, import("@prisma/client/runtime/library").DefaultArgs>;
    create(data: any): import(".prisma/client").Prisma.Prisma__ProductClient<{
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
    update(id: string, data: any): Promise<{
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
    }>;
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
    private normalizeRow;
    importBulk(rows: any[]): Promise<{
        imported: number;
        errors: string[];
    }>;
}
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
        };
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
        };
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
    findOne(id: string): import(".prisma/client").Prisma.Prisma__ProductClient<{
        category: {
            id: string;
            nameEn: string;
            nameAr: string;
            description: string | null;
            parentId: string | null;
            status: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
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
    }, null, import("@prisma/client/runtime/library").DefaultArgs>;
    create(data: any): import(".prisma/client").Prisma.Prisma__ProductClient<{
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
    update(id: string, data: any): Promise<{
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
    }>;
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
        rows: any[];
    }): Promise<{
        imported: number;
        errors: string[];
    }>;
}
export declare class ProductsModule {
}
