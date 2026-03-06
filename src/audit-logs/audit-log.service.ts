import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuditLogService {
    constructor(private prisma: PrismaService) { }

    async log(userId: string | null, action: string, module: string, itemId: string | null, details: any) {
        return this.prisma.auditLog.create({
            data: {
                userId,
                action,
                module,
                itemId,
                details: JSON.stringify(details),
            },
        });
    }

    async findAll(params?: {
        from?: string;
        to?: string;
        userId?: string;
        action?: string;
        module?: string;
        q?: string;
    }) {
        const from = params?.from ? new Date(`${params.from}T00:00:00.000`) : undefined;
        const to = params?.to ? new Date(`${params.to}T23:59:59.999`) : undefined;

        const logs = await this.prisma.auditLog.findMany({
            where: {
                createdAt: {
                    gte: from && !Number.isNaN(from.getTime()) ? from : undefined,
                    lte: to && !Number.isNaN(to.getTime()) ? to : undefined,
                },
                userId: params?.userId || undefined,
                action: params?.action || undefined,
                module: params?.module || undefined,
                OR: params?.q
                    ? [
                        { action: { contains: params.q, mode: 'insensitive' } },
                        { module: { contains: params.q, mode: 'insensitive' } },
                        { itemId: { contains: params.q, mode: 'insensitive' } },
                    ]
                    : undefined,
            },
            include: { user: true },
            orderBy: { createdAt: 'desc' },
            take: 500,
        });

        return logs.map((log) => {
            let parsedDetails: unknown = log.details;
            if (typeof log.details === 'string') {
                try {
                    parsedDetails = JSON.parse(log.details);
                } catch {
                    parsedDetails = log.details;
                }
            }

            return {
                ...log,
                details: parsedDetails,
            };
        });
    }
}
