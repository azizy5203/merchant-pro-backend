import { PrismaService } from '../prisma/prisma.service';
export declare class AuditLogService {
    private prisma;
    constructor(prisma: PrismaService);
    log(userId: string | null, action: string, module: string, itemId: string | null, details: any): Promise<{
        id: string;
        userId: string | null;
        action: string;
        module: string;
        itemId: string | null;
        details: import(".prisma/client").Prisma.JsonValue | null;
        createdAt: Date;
    }>;
    findAll(params?: {
        from?: string;
        to?: string;
        userId?: string;
        action?: string;
        module?: string;
        q?: string;
    }): Promise<{
        details: unknown;
        user: {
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
        id: string;
        userId: string | null;
        action: string;
        module: string;
        itemId: string | null;
        createdAt: Date;
    }[]>;
}
