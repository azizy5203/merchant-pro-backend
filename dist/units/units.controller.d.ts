import { UnitsService } from './units.service';
import { CreateUnitDto, UpdateUnitDto } from './units.dto';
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
