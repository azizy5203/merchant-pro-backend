import { UsersService } from './users.service';
import { CreateUserDto, UpdateUserDto } from './dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(): Promise<{
        role: {
            id: string;
            name: string;
            permissions: import(".prisma/client").Prisma.JsonValue;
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
    create(data: CreateUserDto): Promise<{
        role: {
            id: string;
            name: string;
            permissions: import(".prisma/client").Prisma.JsonValue;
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
            permissions: import(".prisma/client").Prisma.JsonValue;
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
