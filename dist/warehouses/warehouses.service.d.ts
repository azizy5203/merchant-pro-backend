import { PrismaService } from '../prisma/prisma.service';
import { CreateWarehouseDto, UpdateWarehouseDto } from './warehouses.dto';
export declare class WarehousesService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): import(".prisma/client").Prisma.PrismaPromise<{
        id: string;
        nameEn: string;
        nameAr: string;
        location: string | null;
        manager: string | null;
        notes: string | null;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: string): import(".prisma/client").Prisma.Prisma__WarehouseClient<({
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
        location: string | null;
        manager: string | null;
        notes: string | null;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    }) | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
    create(data: CreateWarehouseDto): import(".prisma/client").Prisma.Prisma__WarehouseClient<{
        id: string;
        nameEn: string;
        nameAr: string;
        location: string | null;
        manager: string | null;
        notes: string | null;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, data: UpdateWarehouseDto): import(".prisma/client").Prisma.Prisma__WarehouseClient<{
        id: string;
        nameEn: string;
        nameAr: string;
        location: string | null;
        manager: string | null;
        notes: string | null;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__WarehouseClient<{
        id: string;
        nameEn: string;
        nameAr: string;
        location: string | null;
        manager: string | null;
        notes: string | null;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    getStock(id: string): Promise<{
        id: string;
        productId: string;
        productName: string;
        sku: string | null;
        quantity: number;
    }[]>;
}
