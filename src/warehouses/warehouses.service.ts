import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateWarehouseDto, UpdateWarehouseDto } from './warehouses.dto';

@Injectable()
export class WarehousesService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.warehouse.findMany();
  }

  findOne(id: string) {
    return this.prisma.warehouse.findUnique({
      where: { id },
      include: { stocks: true },
    });
  }

  create(data: CreateWarehouseDto) {
    return this.prisma.warehouse.create({
      data: {
        nameEn: data.nameEn,
        nameAr: data.nameAr,
        ...(data.location !== undefined ? { location: data.location } : {}),
        ...(data.manager !== undefined ? { manager: data.manager } : {}),
        ...(data.notes !== undefined ? { notes: data.notes } : {}),
        ...(data.status !== undefined ? { status: data.status } : {}),
      },
    });
  }

  update(id: string, data: UpdateWarehouseDto) {
    return this.prisma.warehouse.update({
      where: { id },
      data: {
        ...(data.nameEn !== undefined ? { nameEn: data.nameEn } : {}),
        ...(data.nameAr !== undefined ? { nameAr: data.nameAr } : {}),
        ...(data.location !== undefined ? { location: data.location } : {}),
        ...(data.manager !== undefined ? { manager: data.manager } : {}),
        ...(data.notes !== undefined ? { notes: data.notes } : {}),
        ...(data.status !== undefined ? { status: data.status } : {}),
      },
    });
  }

  remove(id: string) {
    return this.prisma.warehouse.delete({ where: { id } });
  }

  async getStock(id: string) {
    return this.prisma.warehouseStock
      .findMany({
        where: { warehouseId: id, quantity: { gt: 0 } },
        include: { product: true },
      })
      .then((stocks) =>
        stocks.map((s) => ({
          id: s.id,
          productId: s.productId,
          productName: s.product.nameEn,
          sku: s.product.sku,
          quantity: s.quantity,
        })),
      );
  }
}
