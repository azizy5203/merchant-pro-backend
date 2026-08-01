"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditLogService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let AuditLogService = class AuditLogService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async log(userId, action, module, itemId, details) {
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
    async findAll(params) {
        const from = params?.from
            ? new Date(`${params.from}T00:00:00.000`)
            : undefined;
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
            let parsedDetails = log.details;
            if (typeof log.details === 'string') {
                try {
                    parsedDetails = JSON.parse(log.details);
                }
                catch {
                    parsedDetails = log.details;
                }
            }
            return {
                ...log,
                details: parsedDetails,
            };
        });
    }
};
exports.AuditLogService = AuditLogService;
exports.AuditLogService = AuditLogService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AuditLogService);
//# sourceMappingURL=audit-log.service.js.map