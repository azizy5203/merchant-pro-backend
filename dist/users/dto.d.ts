export declare class CreateUserDto {
    name: string;
    email: string;
    phone?: string;
    roleId: string;
    password?: string;
    status?: boolean;
}
export declare class UpdateUserDto {
    name?: string;
    email?: string;
    phone?: string;
    roleId?: string;
    password?: string;
    status?: boolean;
}
