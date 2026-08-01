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
exports.SuppliersModule = exports.SuppliersController = exports.SuppliersService = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const prisma_service_1 = require("../prisma/prisma.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permission_guard_1 = require("../auth/permission.guard");
let SuppliersService = class SuppliersService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    findAll() {
        return this.prisma.supplier.findMany();
    }
    findOne(id) {
        return this.prisma.supplier.findUnique({ where: { id } });
    }
    create(data) {
        return this.prisma.supplier.create({
            data: {
                ...data,
                balance: data.balance ? Number(data.balance) : 0,
            },
        });
    }
    update(id, data) {
        return this.prisma.supplier.update({
            where: { id },
            data: {
                ...data,
                balance: data.balance !== undefined ? Number(data.balance) : undefined,
            },
        });
    }
    remove(id) {
        return this.prisma.supplier.delete({ where: { id } });
    }
    async getStatement(id) {
        const invoices = await this.prisma.purchase.findMany({
            where: { supplierId: id },
            orderBy: { date: 'desc' },
        });
        const supplier = await this.prisma.supplier.findUnique({ where: { id } });
        return { invoices, totalDebt: supplier?.balance || 0 };
    }
    normalizeRow(row) {
        if (!row || typeof row !== 'object')
            return {};
        const labelMap = {
            Name: 'name',
            CompanyName: 'companyName',
            Phone: 'phone',
            Email: 'email',
            Address: 'address',
            City: 'city',
            Notes: 'notes',
        };
        const out = { ...row };
        for (const [label, key] of Object.entries(labelMap)) {
            if (out[label] !== undefined) {
                out[key] = out[label];
                delete out[label];
            }
        }
        return out;
    }
    async importBulk(rows) {
        const errors = [];
        let imported = 0;
        for (let i = 0; i < rows.length; i++) {
            try {
                const row = this.normalizeRow(rows[i]);
                const name = String(row.name ?? '').trim();
                if (!name) {
                    errors.push(`Row ${i + 1}: name is required`);
                    continue;
                }
                await this.prisma.supplier.create({
                    data: {
                        name,
                        companyName: row.companyName ? String(row.companyName) : null,
                        phone: row.phone ? String(row.phone) : null,
                        email: row.email ? String(row.email) : null,
                        address: row.address ? String(row.address) : null,
                        city: row.city ? String(row.city) : null,
                        notes: row.notes ? String(row.notes) : null,
                        status: true,
                    },
                });
                imported++;
            }
            catch (e) {
                errors.push(`Row ${i + 1}: ${e?.message || 'Unknown error'}`);
            }
        }
        return { imported, errors };
    }
};
exports.SuppliersService = SuppliersService;
exports.SuppliersService = SuppliersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SuppliersService);
let SuppliersController = class SuppliersController {
    constructor(service) {
        this.service = service;
    }
    findAll() {
        return this.service.findAll();
    }
    getStatement(id) {
        return this.service.getStatement(id);
    }
    findOne(id) {
        return this.service.findOne(id);
    }
    create(data) {
        return this.service.create(data);
    }
    importBulk(body) {
        return this.service.importBulk(body.rows || []);
    }
    update(id, data) {
        return this.service.update(id, data);
    }
    remove(id) {
        return this.service.remove(id);
    }
};
exports.SuppliersController = SuppliersController;
__decorate([
    (0, common_1.Get)(),
    (0, permission_guard_1.Permissions)('suppliers', 'view'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SuppliersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id/statement'),
    (0, permission_guard_1.Permissions)('suppliers', 'view'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SuppliersController.prototype, "getStatement", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, permission_guard_1.Permissions)('suppliers', 'view'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SuppliersController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    (0, permission_guard_1.Permissions)('suppliers', 'create'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SuppliersController.prototype, "create", null);
__decorate([
    (0, common_1.Post)('import'),
    (0, permission_guard_1.Permissions)('suppliers', 'import'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SuppliersController.prototype, "importBulk", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, permission_guard_1.Permissions)('suppliers', 'edit'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], SuppliersController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, permission_guard_1.Permissions)('suppliers', 'delete'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SuppliersController.prototype, "remove", null);
exports.SuppliersController = SuppliersController = __decorate([
    (0, swagger_1.ApiTags)('Suppliers'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permission_guard_1.PermissionsGuard),
    (0, common_1.Controller)('suppliers'),
    __metadata("design:paramtypes", [SuppliersService])
], SuppliersController);
let SuppliersModule = class SuppliersModule {
};
exports.SuppliersModule = SuppliersModule;
exports.SuppliersModule = SuppliersModule = __decorate([
    (0, common_1.Module)({
        providers: [SuppliersService],
        controllers: [SuppliersController],
    })
], SuppliersModule);
//# sourceMappingURL=suppliers.module.js.map