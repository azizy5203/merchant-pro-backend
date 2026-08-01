import { PrismaService } from '../prisma/prisma.service';
export interface AuditLogQuery {
    from?: string;
    to?: string;
    userId?: string;
    action?: string;
    module?: string;
    q?: string;
}
export declare class AuditLogService {
    private prisma;
    constructor(prisma: PrismaService);
    log(userId: string | null, action: string, module: string, itemId: string | null, details: unknown): Promise<{
        id: string;
        userId: string | null;
        action: string;
        module: string;
        itemId: string | null;
        details: import(".prisma/client").Prisma.JsonValue | null;
        createdAt: Date;
    }>;
    findAll(params?: AuditLogQuery): Promise<{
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
        } | null;
        id: string;
        userId: string | null;
        action: string;
        module: string;
        itemId: string | null;
        createdAt: Date;
    }[]>;
}
