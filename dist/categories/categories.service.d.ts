import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto, UpdateCategoryDto } from './categories.dto';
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
    findOne(id: string): import(".prisma/client").Prisma.Prisma__CategoryClient<({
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
    }) | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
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
