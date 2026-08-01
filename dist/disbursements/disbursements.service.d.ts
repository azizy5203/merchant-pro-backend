import { PrismaService } from '../prisma/prisma.service';
import { CreateDisbursementDto } from './disbursements.dto';
export declare class DisbursementsService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): import(".prisma/client").Prisma.PrismaPromise<({
        requester: {
            id: string;
            email: string;
            password: string;
            name: string;
            phone: string | null;
            roleId: string;
            status: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
        id: string;
        amount: import("@prisma/client/runtime/library").Decimal;
        reason: string;
        category: string;
        requesterId: string;
        status: string;
        approverId: string | null;
        notes: string | null;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
    create(data: CreateDisbursementDto, userId: string): import(".prisma/client").Prisma.Prisma__DisbursementClient<{
        id: string;
        amount: import("@prisma/client/runtime/library").Decimal;
        reason: string;
        category: string;
        requesterId: string;
        status: string;
        approverId: string | null;
        notes: string | null;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    approve(id: string, userId: string): Promise<{
        id: string;
        amount: import("@prisma/client/runtime/library").Decimal;
        reason: string;
        category: string;
        requesterId: string;
        status: string;
        approverId: string | null;
        notes: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    reject(id: string, userId: string): Promise<{
        id: string;
        amount: import("@prisma/client/runtime/library").Decimal;
        reason: string;
        category: string;
        requesterId: string;
        status: string;
        approverId: string | null;
        notes: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
