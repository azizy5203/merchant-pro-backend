import { CategoriesService } from './categories.service';
import { CreateCategoryDto, UpdateCategoryDto } from './categories.dto';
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
        } | null;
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
    create(data: CreateCategoryDto): import(".prisma/client").Prisma.Prisma__CategoryClient<{
        id: string;
        nameEn: string;
        nameAr: string;
        description: string | null;
        parentId: string | null;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, data: UpdateCategoryDto): import(".prisma/client").Prisma.Prisma__CategoryClient<{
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
