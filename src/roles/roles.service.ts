import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRoleDto, UpdateRoleDto } from './dto';

@Injectable()
export class RolesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.role.findMany();
  }

  async findOne(id: string) {
    return this.prisma.role.findUnique({ where: { id } });
  }

  async create(data: CreateRoleDto) {
    return this.prisma.role.create({
      data: {
        name: data.name,
        permissions: data.permissions,
      },
    });
  }

  async update(id: string, data: UpdateRoleDto) {
    return this.prisma.role.update({
      where: { id },
      data: {
        ...(data.name !== undefined ? { name: data.name } : {}),
        ...(data.permissions !== undefined
          ? { permissions: data.permissions }
          : {}),
      },
    });
  }

  async remove(id: string) {
    return this.prisma.role.delete({ where: { id } });
  }
}
