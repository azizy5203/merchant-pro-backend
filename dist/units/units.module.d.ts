import { PrismaService } from '../prisma/prisma.service';
export declare class UnitsService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): import(".prisma/client").Prisma.PrismaPromise<{
        id: string;
        nameEn: string;
        nameAr: string;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: string): import(".prisma/client").Prisma.Prisma__UnitClient<{
        id: string;
        nameEn: string;
        nameAr: string;
        createdAt: Date;
        updatedAt: Date;
    }, null, import("@prisma/client/runtime/library").DefaultArgs>;
    create(data: any): import(".prisma/client").Prisma.Prisma__UnitClient<{
        id: string;
        nameEn: string;
        nameAr: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, data: any): import(".prisma/client").Prisma.Prisma__UnitClient<{
        id: string;
        nameEn: string;
        nameAr: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__UnitClient<{
        id: string;
        nameEn: string;
        nameAr: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
}
export declare class UnitsController {
    private readonly service;
    constructor(service: UnitsService);
    findAll(): import(".prisma/client").Prisma.PrismaPromise<{
        id: string;
        nameEn: string;
        nameAr: string;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    create(data: any): import(".prisma/client").Prisma.Prisma__UnitClient<{
        id: string;
        nameEn: string;
        nameAr: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, data: any): import(".prisma/client").Prisma.Prisma__UnitClient<{
        id: string;
        nameEn: string;
        nameAr: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__UnitClient<{
        id: string;
        nameEn: string;
        nameAr: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
}
export declare class UnitsModule {
}
