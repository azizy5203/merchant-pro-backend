import { Permissions } from '../common/types';
export declare class CreateRoleDto {
    name: string;
    permissions: Permissions;
}
export declare class UpdateRoleDto {
    name?: string;
    permissions?: Permissions;
}
