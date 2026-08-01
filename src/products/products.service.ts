import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { toStringValue } from '../common/string';
import {
  CreateProductDto,
  UpdateProductDto,
  ProductImportRow,
} from './products.dto';
import { ImportResult } from '../common/types';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.product.findMany({
      include: { category: true, unit: true, supplier: true, stocks: true },
    });
  }

  findOne(id: string) {
    return this.prisma.product.findUnique({
      where: { id },
      include: {
        category: true,
        unit: true,
        stocks: { include: { warehouse: true } },
      },
    });
  }

  create(data: CreateProductDto) {
    const { stocks, ...rest } = data;
    return this.prisma.product.create({
      data: {
        nameEn: rest.nameEn,
        nameAr: rest.nameAr,
        ...(rest.sku !== undefined ? { sku: rest.sku } : {}),
        ...(rest.categoryId !== undefined
          ? { categoryId: rest.categoryId }
          : {}),
        ...(rest.supplierId !== undefined
          ? { supplierId: rest.supplierId }
          : {}),
        unitId: rest.unitId,
        costPrice: rest.costPrice ?? 0,
        profitType: rest.profitType ?? 'amount',
        profitValue: rest.profitValue ?? 0,
        sellingPrice: rest.sellingPrice ?? 0,
        ...(rest.status !== undefined ? { status: rest.status } : {}),
        stocks: stocks?.length
          ? {
              create: stocks.map((s) => ({
                warehouseId: s.warehouseId,
                quantity: s.quantity,
              })),
            }
          : undefined,
      },
      include: { stocks: true },
    });
  }

  async update(id: string, data: UpdateProductDto) {
    const { stocks, ...rest } = data;
    return this.prisma.$transaction(async (tx) => {
      // Update core product data
      await tx.product.update({
        where: { id },
        data: {
          ...(rest.nameEn !== undefined ? { nameEn: rest.nameEn } : {}),
          ...(rest.nameAr !== undefined ? { nameAr: rest.nameAr } : {}),
          ...(rest.sku !== undefined ? { sku: rest.sku } : {}),
          ...(rest.categoryId !== undefined
            ? { categoryId: rest.categoryId }
            : {}),
          ...(rest.supplierId !== undefined
            ? { supplierId: rest.supplierId }
            : {}),
          ...(rest.unitId !== undefined ? { unitId: rest.unitId } : {}),
          ...(rest.costPrice !== undefined
            ? { costPrice: rest.costPrice }
            : {}),
          ...(rest.profitType !== undefined
            ? { profitType: rest.profitType }
            : {}),
          ...(rest.profitValue !== undefined
            ? { profitValue: rest.profitValue }
            : {}),
          ...(rest.sellingPrice !== undefined
            ? { sellingPrice: rest.sellingPrice }
            : {}),
          ...(rest.status !== undefined ? { status: rest.status } : {}),
        },
      });

      // Handle stocks: delete existing and recreate or upsert.
      // Easiest is to delete all for this product and recreate if passed.
      if (stocks) {
        await tx.warehouseStock.deleteMany({ where: { productId: id } });
        if (stocks.length > 0) {
          await tx.warehouseStock.createMany({
            data: stocks.map((s) => ({
              productId: id,
              warehouseId: s.warehouseId,
              quantity: s.quantity,
            })),
          });
        }
      }

      return tx.product.findUnique({
        where: { id },
        include: { stocks: true },
      });
    });
  }

  remove(id: string) {
    return this.prisma.product.delete({ where: { id } });
  }

  private normalizeRow(row: ProductImportRow): Record<string, unknown> {
    if (!row || typeof row !== 'object') return {};
    const labelMap: Record<string, string> = {
      NameEN: 'nameEn',
      NameAR: 'nameAr',
      SKU: 'sku',
      CostPrice: 'costPrice',
      ProfitValue: 'profitValue',
      SellingPrice: 'sellingPrice',
      UnitId: 'unitId',
      CategoryId: 'categoryId',
      SupplierId: 'supplierId',
    };
    const out: Record<string, unknown> = { ...row };
    for (const [label, key] of Object.entries(labelMap)) {
      if (out[label] !== undefined) {
        out[key] = out[label];
        delete out[label];
      }
    }
    return out;
  }

  async importBulk(rows: ProductImportRow[]): Promise<ImportResult> {
    const errors: string[] = [];
    let imported = 0;
    let defaultUnitId: string | null = null;

    for (let i = 0; i < rows.length; i++) {
      try {
        const row = this.normalizeRow(rows[i]);
        const nameEn = toStringValue(row.nameEn).trim();
        const nameAr = toStringValue(row.nameAr).trim();
        if (!nameEn || !nameAr) {
          errors.push(`Row ${i + 1}: nameEn and nameAr are required`);
          continue;
        }

        const sku = row.sku ? toStringValue(row.sku).trim() : null;

        if (!row.unitId && !defaultUnitId) {
          const unit = await this.prisma.unit.findFirst();
          defaultUnitId =
            unit?.id ||
            (
              await this.prisma.unit.create({
                data: { nameEn: 'Piece', nameAr: 'قطعة' },
              })
            ).id;
        }

        const data: Prisma.ProductUncheckedCreateInput = {
          nameEn,
          nameAr,
          ...(sku ? { sku } : {}),
          ...(row.categoryId
            ? { categoryId: toStringValue(row.categoryId) }
            : {}),
          ...(row.supplierId
            ? { supplierId: toStringValue(row.supplierId) }
            : {}),
          unitId: row.unitId ? toStringValue(row.unitId) : defaultUnitId!,
          costPrice: Number(row.costPrice) || 0,
          profitType: row.profitType ? toStringValue(row.profitType) : 'amount',
          profitValue: Number(row.profitValue) || 0,
          sellingPrice: Number(row.sellingPrice) || 0,
          status: true,
        };

        if (sku) {
          await this.prisma.product.upsert({
            where: { sku },
            update: data,
            create: data,
          });
        } else {
          await this.prisma.product.create({ data });
        }
        imported++;
      } catch (e) {
        const message = e instanceof Error ? e.message : 'Unknown error';
        errors.push(`Row ${i + 1}: ${message}`);
      }
    }

    return { imported, errors };
  }
}
