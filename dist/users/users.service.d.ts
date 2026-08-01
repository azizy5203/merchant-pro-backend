import { OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';
import { CreateUserDto, UpdateUserDto } from './dto';
export declare class UsersService implements OnModuleInit {
    private prisma;
    constructor(prisma: PrismaService);
    onModuleInit(): Promise<void>;
    findAll(): Promise<{
        role: {
            id: string;
            name: string;
            permissions: Prisma.JsonValue;
            createdAt: Date;
            updatedAt: Date;
        };
        email: string;
        id: string;
        name: string;
        phone: string | null;
        roleId: string;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: string): Promise<{
        role: {
            id: string;
            name: string;
            permissions: Prisma.JsonValue;
            createdAt: Date;
            updatedAt: Date;
        };
        email: string;
        id: string;
        name: string;
        phone: string | null;
        roleId: string;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    create(data: CreateUserDto): Promise<{
        role: {
            id: string;
            name: string;
            permissions: Prisma.JsonValue;
            createdAt: Date;
            updatedAt: Date;
        };
        email: string;
        id: string;
        name: string;
        phone: string | null;
        roleId: string;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: string, data: UpdateUserDto): Promise<{
        role: {
            id: string;
            name: string;
            permissions: Prisma.JsonValue;
            createdAt: Date;
            updatedAt: Date;
        };
        email: string;
        id: string;
        name: string;
        phone: string | null;
        roleId: string;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string): Promise<{
        id: string;
        email: string;
        password: string;
        name: string;
        phone: string | null;
        roleId: string;
        status: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
