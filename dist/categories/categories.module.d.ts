import { PrismaService } from '../prisma/prisma.service';
export declare class CategoriesService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): import(".prisma/client").Prisma.PrismaPromise<({
        parent: {
            id: string;
            nameEn: string;
            nameAr: string;
            description: string | null;
            parentId: string | null;
            status: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
        id: string;
        nameEn: string;
        nameAr: string;
        description: string | null;
        parentId: string | null;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
    findOne(id: string): import(".prisma/client").Prisma.Prisma__CategoryClient<{
        parent: {
            id: string;
            nameEn: string;
            nameAr: string;
            description: string | null;
            parentId: string | null;
            status: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
        children: {
            id: string;
            nameEn: string;
            nameAr: string;
            description: string | null;
            parentId: string | null;
            status: boolean;
            createdAt: Date;
            updatedAt: Date;
        }[];
    } & {
        id: string;
        nameEn: string;
        nameAr: string;
        description: string | null;
        parentId: string | null;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, null, import("@prisma/client/runtime/library").DefaultArgs>;
    create(data: any): import(".prisma/client").Prisma.Prisma__CategoryClient<{
        id: string;
        nameEn: string;
        nameAr: string;
        description: string | null;
        parentId: string | null;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, data: any): import(".prisma/client").Prisma.Prisma__CategoryClient<{
        id: string;
        nameEn: string;
        nameAr: string;
        description: string | null;
        parentId: string | null;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__CategoryClient<{
        id: string;
        nameEn: string;
        nameAr: string;
        description: string | null;
        parentId: string | null;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
}
export declare class CategoriesController {
    private readonly service;
    constructor(service: CategoriesService);
    findAll(): import(".prisma/client").Prisma.PrismaPromise<({
        parent: {
            id: string;
            nameEn: string;
            nameAr: string;
            description: string | null;
            parentId: string | null;
            status: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
        id: string;
        nameEn: string;
        nameAr: string;
        description: string | null;
        parentId: string | null;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
    create(data: any): import(".prisma/client").Prisma.Prisma__CategoryClient<{
        id: string;
        nameEn: string;
        nameAr: string;
        description: string | null;
        parentId: string | null;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, data: any): import(".prisma/client").Prisma.Prisma__CategoryClient<{
        id: string;
        nameEn: string;
        nameAr: string;
        description: string | null;
        parentId: string | null;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__CategoryClient<{
        id: string;
        nameEn: string;
        nameAr: string;
        description: string | null;
        parentId: string | null;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
}
export declare class CategoriesModule {
}
