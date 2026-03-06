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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DisbursementsModule = exports.DisbursementsController = exports.DisbursementsService = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const prisma_service_1 = require("../prisma/prisma.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permission_guard_1 = require("../auth/permission.guard");
let DisbursementsService = class DisbursementsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    findAll() {
        return this.prisma.disbursement.findMany({
            include: { requester: true },
            orderBy: { createdAt: "desc" },
        });
    }
    create(data, userId) {
        return this.prisma.disbursement.create({
            data: {
                ...data,
                amount: Number(data.amount) || 0,
                requesterId: userId,
            },
        });
    }
    async approve(id, userId) {
        return this.prisma.disbursement.update({
            where: { id },
            data: { status: "approved", approverId: userId },
        });
    }
    async reject(id, userId) {
        return this.prisma.disbursement.update({
            where: { id },
            data: { status: "rejected", approverId: userId },
        });
    }
};
exports.DisbursementsService = DisbursementsService;
exports.DisbursementsService = DisbursementsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DisbursementsService);
let DisbursementsController = class DisbursementsController {
    constructor(service) {
        this.service = service;
    }
    findAll() {
        return this.service.findAll();
    }
    create(data, req) {
        return this.service.create(data, req.user?.id || "system");
    }
    approve(id, req) {
        return this.service.approve(id, req.user?.id || "system");
    }
    reject(id, req) {
        return this.service.reject(id, req.user?.id || "system");
    }
};
exports.DisbursementsController = DisbursementsController;
__decorate([
    (0, common_1.Get)(),
    (0, permission_guard_1.Permissions)("disbursements", "view"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DisbursementsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Post)(),
    (0, permission_guard_1.Permissions)("disbursements", "create"),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], DisbursementsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(":id/approve"),
    (0, permission_guard_1.Permissions)("disbursements", "edit"),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], DisbursementsController.prototype, "approve", null);
__decorate([
    (0, common_1.Patch)(":id/reject"),
    (0, permission_guard_1.Permissions)("disbursements", "edit"),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], DisbursementsController.prototype, "reject", null);
exports.DisbursementsController = DisbursementsController = __decorate([
    (0, swagger_1.ApiTags)("Cash Disbursements"),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permission_guard_1.PermissionsGuard),
    (0, common_1.Controller)("disbursements"),
    __metadata("design:paramtypes", [DisbursementsService])
], DisbursementsController);
let DisbursementsModule = class DisbursementsModule {
};
exports.DisbursementsModule = DisbursementsModule;
exports.DisbursementsModule = DisbursementsModule = __decorate([
    (0, common_1.Module)({
        providers: [DisbursementsService],
        controllers: [DisbursementsController],
    })
], DisbursementsModule);
//# sourceMappingURL=disbursements.module.js.map