import { PrismaService } from '../prisma/prisma.service';
import { CreateUnitDto, UpdateUnitDto } from './units.dto';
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
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
    create(data: CreateUnitDto): import(".prisma/client").Prisma.Prisma__UnitClient<{
        id: string;
        nameEn: string;
        nameAr: string;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, data: UpdateUnitDto): import(".prisma/client").Prisma.Prisma__UnitClient<{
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
