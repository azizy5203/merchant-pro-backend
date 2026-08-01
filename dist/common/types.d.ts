import { Request } from 'express';
export type Permissions = Record<string, Record<string, boolean>>;
export interface JwtPayload {
    sub: string;
    email: string;
}
export interface AuthUser {
    id: string;
    email: string;
    name: string;
    phone: string | null;
    roleId: string;
    status: boolean;
    role: {
        id: string;
        name: string;
        permissions: Permissions;
    };
    permissions: Permissions;
}
export interface RequestWithUser extends Request {
    user: AuthUser;
}
export interface ImportResult {
    imported: number;
    errors: string[];
}
