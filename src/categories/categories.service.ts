import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto, UpdateCategoryDto } from './categories.dto';

@Injectable()
export class CategoriesService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.category.findMany({ include: { parent: true } });
  }

  findOne(id: string) {
    return this.prisma.category.findUnique({
      where: { id },
      include: { parent: true, children: true },
    });
  }

  create(data: CreateCategoryDto) {
    return this.prisma.category.create({
      data: {
        nameEn: data.nameEn,
        nameAr: data.nameAr,
        ...(data.description !== undefined
          ? { description: data.description }
          : {}),
        ...(data.parentId !== undefined ? { parentId: data.parentId } : {}),
        ...(data.status !== undefined ? { status: data.status } : {}),
      },
    });
  }

  update(id: string, data: UpdateCategoryDto) {
    return this.prisma.category.update({
      where: { id },
      data: {
        ...(data.nameEn !== undefined ? { nameEn: data.nameEn } : {}),
        ...(data.nameAr !== undefined ? { nameAr: data.nameAr } : {}),
        ...(data.description !== undefined
          ? { description: data.description }
          : {}),
        ...(data.parentId !== undefined ? { parentId: data.parentId } : {}),
        ...(data.status !== undefined ? { status: data.status } : {}),
      },
    });
  }

  remove(id: string) {
    return this.prisma.category.delete({ where: { id } });
  }
}
