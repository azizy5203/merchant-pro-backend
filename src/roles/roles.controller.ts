import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard, Permissions } from '../auth/permission.guard';
import { RolesService } from './roles.service';

@ApiTags('Roles')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('roles')
export class RolesController {
    constructor(private readonly rolesService: RolesService) { }

    @Get()
    @Permissions('roles', 'view')
    async findAll() {
        return this.rolesService.findAll();
    }

    @Post()
    @Permissions('roles', 'create')
    async create(@Body() data: any) {
        return this.rolesService.create(data);
    }

    @Put(':id')
    @Permissions('roles', 'edit')
    async update(@Param('id') id: string, @Body() data: any) {
        return this.rolesService.update(id, data);
    }

    @Delete(':id')
    @Permissions('roles', 'delete')
    async remove(@Param('id') id: string) {
        return this.rolesService.remove(id);
    }
}
