"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const bcrypt = __importStar(require("bcrypt"));
const client_1 = require("@prisma/client");
let UsersService = class UsersService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async onModuleInit() {
        let adminRole = await this.prisma.role.findUnique({
            where: { name: 'Admin' },
        });
        const modules = [
            'dashboard',
            'products',
            'categories',
            'units',
            'clients',
            'suppliers',
            'invoices',
            'purchases',
            'reports',
            'disbursements',
            'users',
            'warehouses',
            'stockMovements',
            'roles',
            'auditLogs',
        ];
        const fullPermissions = {};
        modules.forEach((m) => {
            fullPermissions[m] = {
                view: true,
                create: true,
                edit: true,
                delete: true,
                export: true,
                import: true,
                print: true,
            };
        });
        if (!adminRole) {
            adminRole = await this.prisma.role.create({
                data: { name: 'Admin', permissions: fullPermissions },
            });
        }
        else {
            const current = (adminRole.permissions ?? {});
            const merged = { ...current };
            modules.forEach((m) => {
                const currentModulePerms = current[m] ?? {};
                merged[m] = {
                    view: currentModulePerms.view ?? true,
                    create: currentModulePerms.create ?? true,
                    edit: currentModulePerms.edit ?? true,
                    delete: currentModulePerms.delete ?? true,
                    export: currentModulePerms.export ?? true,
                    import: currentModulePerms.import ?? true,
                    print: currentModulePerms.print ?? true,
                };
            });
            adminRole = await this.prisma.role.update({
                where: { id: adminRole.id },
                data: { permissions: merged },
            });
        }
        const adminUser = await this.prisma.user.findUnique({
            where: { email: 'admin@admin.com' },
        });
        if (!adminUser) {
            const hashedPassword = await bcrypt.hash('Admin@1234', 10);
            await this.prisma.user.create({
                data: {
                    email: 'admin@admin.com',
                    password: hashedPassword,
                    name: 'Main Admin',
                    roleId: adminRole.id,
                    status: true,
                },
            });
        }
    }
    async findAll() {
        return this.prisma.user.findMany({
            select: {
                id: true,
                email: true,
                name: true,
                phone: true,
                roleId: true,
                status: true,
                createdAt: true,
                updatedAt: true,
                role: true,
            },
        });
    }
    async findOne(id) {
        return this.prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                email: true,
                name: true,
                phone: true,
                roleId: true,
                status: true,
                createdAt: true,
                updatedAt: true,
                role: true,
            },
        });
    }
    async create(data) {
        if (!data.name || !data.email || !data.roleId || !data.password) {
            throw new common_1.BadRequestException('name, email, roleId and password are required');
        }
        if (data.password.length < 6) {
            throw new common_1.BadRequestException('password must be at least 6 characters');
        }
        const role = await this.prisma.role.findUnique({
            where: { id: data.roleId },
        });
        if (!role) {
            throw new common_1.NotFoundException('Role not found');
        }
        const hashedPassword = await bcrypt.hash(data.password, 10);
        try {
            return await this.prisma.user.create({
                data: {
                    name: data.name,
                    email: data.email.toLowerCase(),
                    phone: data.phone ?? null,
                    roleId: data.roleId,
                    status: data.status ?? true,
                    password: hashedPassword,
                },
                select: {
                    id: true,
                    email: true,
                    name: true,
                    phone: true,
                    roleId: true,
                    status: true,
                    createdAt: true,
                    updatedAt: true,
                    role: true,
                },
            });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError) {
                if (error.code === 'P2002') {
                    throw new common_1.ConflictException('Email already exists');
                }
                if (error.code === 'P2003') {
                    throw new common_1.BadRequestException('Invalid roleId');
                }
            }
            throw error;
        }
    }
    async update(id, data) {
        const updateData = {
            ...(data.name !== undefined ? { name: data.name } : {}),
            ...(data.email !== undefined ? { email: data.email.toLowerCase() } : {}),
            ...(data.phone !== undefined ? { phone: data.phone || null } : {}),
            ...(data.roleId !== undefined ? { roleId: data.roleId } : {}),
            ...(data.status !== undefined ? { status: data.status } : {}),
        };
        if (data.password) {
            if (data.password.length < 6) {
                throw new common_1.BadRequestException('password must be at least 6 characters');
            }
            updateData.password = await bcrypt.hash(data.password, 10);
        }
        try {
            return await this.prisma.user.update({
                where: { id },
                data: updateData,
                select: {
                    id: true,
                    email: true,
                    name: true,
                    phone: true,
                    roleId: true,
                    status: true,
                    createdAt: true,
                    updatedAt: true,
                    role: true,
                },
            });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError) {
                if (error.code === 'P2002') {
                    throw new common_1.ConflictException('Email already exists');
                }
                if (error.code === 'P2003') {
                    throw new common_1.BadRequestException('Invalid roleId');
                }
                if (error.code === 'P2025') {
                    throw new common_1.NotFoundException('User not found');
                }
            }
            throw error;
        }
    }
    async remove(id) {
        return this.prisma.user.delete({ where: { id } });
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UsersService);
//# sourceMappingURL=users.service.js.map