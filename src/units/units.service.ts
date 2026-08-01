import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUnitDto, UpdateUnitDto } from './units.dto';

@Injectable()
export class UnitsService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.unit.findMany();
  }

  findOne(id: string) {
    return this.prisma.unit.findUnique({ where: { id } });
  }

  create(data: CreateUnitDto) {
    return this.prisma.unit.create({
      data: {
        nameEn: data.nameEn,
        nameAr: data.nameAr,
      },
    });
  }

  update(id: string, data: UpdateUnitDto) {
    return this.prisma.unit.update({
      where: { id },
      data: {
        ...(data.nameEn !== undefined ? { nameEn: data.nameEn } : {}),
        ...(data.nameAr !== undefined ? { nameAr: data.nameAr } : {}),
      },
    });
  }

  remove(id: string) {
    return this.prisma.unit.delete({ where: { id } });
  }
}
