import { BadRequestException, ConflictException, Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { Prisma } from '@prisma/client';

@Injectable()
export class UsersService implements OnModuleInit {
    constructor(private prisma: PrismaService) { }

    async onModuleInit() {
        // Check if Admin role exists
        let adminRole = await this.prisma.role.findUnique({ where: { name: 'Admin' } });
        const modules = [
            "dashboard",
            "products",
            "categories",
            "units",
            "clients",
            "suppliers",
            "invoices",
            "purchases",
            "reports",
            "disbursements",
            "users",
            "warehouses",
            "stockMovements",
            "roles",
            "auditLogs",
        ];

        const fullPermissions: any = {};
        modules.forEach((m) => {
            fullPermissions[m] = { view: true, create: true, edit: true, delete: true, export: true, import: true, print: true };
        });

        if (!adminRole) {
            adminRole = await this.prisma.role.create({
                data: { name: 'Admin', permissions: fullPermissions }
            });
        } else {
            // Backfill newly introduced modules/permissions for existing Admin role.
            const current = (adminRole.permissions || {}) as Record<string, Record<string, boolean>>;
            const merged = { ...current };
            modules.forEach((m) => {
                const currentModulePerms = current[m] || {};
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

        // Check if default Admin user exists
        const adminUser = await this.prisma.user.findUnique({ where: { email: 'admin@admin.com' } });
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

    async findOne(id: string) {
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

    async create(data: any) {
        if (!data?.name || !data?.email || !data?.roleId || !data?.password) {
            throw new BadRequestException('name, email, roleId and password are required');
        }

        if (String(data.password).length < 6) {
            throw new BadRequestException('password must be at least 6 characters');
        }

        const role = await this.prisma.role.findUnique({ where: { id: data.roleId } });
        if (!role) {
            throw new NotFoundException('Role not found');
        }

        const hashedPassword = await bcrypt.hash(String(data.password), 10);

        try {
            return await this.prisma.user.create({
                data: {
                    name: String(data.name),
                    email: String(data.email).toLowerCase(),
                    phone: data.phone || null,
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
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                if (error.code === 'P2002') {
                    throw new ConflictException('Email already exists');
                }
                if (error.code === 'P2003') {
                    throw new BadRequestException('Invalid roleId');
                }
            }
            throw error;
        }
    }

    async update(id: string, data: any) {
        const updateData: any = {
            ...(data?.name !== undefined ? { name: String(data.name) } : {}),
            ...(data?.email !== undefined ? { email: String(data.email).toLowerCase() } : {}),
            ...(data?.phone !== undefined ? { phone: data.phone || null } : {}),
            ...(data?.roleId !== undefined ? { roleId: data.roleId } : {}),
            ...(data?.status !== undefined ? { status: data.status } : {}),
        };

        if (data?.password) {
            if (String(data.password).length < 6) {
                throw new BadRequestException('password must be at least 6 characters');
            }
            updateData.password = await bcrypt.hash(String(data.password), 10);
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
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                if (error.code === 'P2002') {
                    throw new ConflictException('Email already exists');
                }
                if (error.code === 'P2003') {
                    throw new BadRequestException('Invalid roleId');
                }
                if (error.code === 'P2025') {
                    throw new NotFoundException('User not found');
                }
            }
            throw error;
        }
    }

    async remove(id: string) {
        return this.prisma.user.delete({ where: { id } });
    }
}
