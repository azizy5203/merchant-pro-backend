import { Injectable, CanActivate, ExecutionContext, ForbiddenException, SetMetadata } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

export const Permissions = (module: string, action: string) => SetMetadata('permission', { module, action });

@Injectable()
export class PermissionsGuard implements CanActivate {
    constructor(private reflector: Reflector) { }

    canActivate(context: ExecutionContext): boolean {
        const requiredPermission = this.reflector.get<{ module: string; action: string }>(
            'permission',
            context.getHandler(),
        );

        if (!requiredPermission) {
            return true; // No specific permission required
        }

        const { user } = context.switchToHttp().getRequest();
        const { module, action } = requiredPermission;

        // Permissions structure: { [module]: { [action]: boolean } }
        const userPermissions = user.role?.permissions || {};
        const modulePermissions = userPermissions[module] || {};

        if (modulePermissions[action] === true) {
            return true;
        }

        throw new ForbiddenException(`Insufficient permission: ${module}.${action}`);
    }
}
