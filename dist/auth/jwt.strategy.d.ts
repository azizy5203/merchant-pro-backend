import { PrismaService } from '../prisma/prisma.service';
declare const JwtStrategy_base: new (...args: any) => any;
export declare class JwtStrategy extends JwtStrategy_base {
    private prisma;
    constructor(prisma: PrismaService);
    validate(payload: any): Promise<{
        permissions: import(".prisma/client").Prisma.JsonValue;
        role: {
            id: string;
            name: string;
            permissions: import(".prisma/client").Prisma.JsonValue;
            createdAt: Date;
            updatedAt: Date;
        };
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
export {};
