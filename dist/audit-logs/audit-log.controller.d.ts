import { AuditLogService } from './audit-log.service';
export declare class AuditLogController {
    private readonly auditLogService;
    constructor(auditLogService: AuditLogService);
    findAll(from?: string, to?: string, userId?: string, action?: string, module?: string, q?: string): Promise<{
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
