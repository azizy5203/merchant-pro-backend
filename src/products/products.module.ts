import {
  Injectable,
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Module,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { PrismaService } from '../prisma/prisma.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard, Permissions } from '../auth/permission.guard';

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
  create(data: any) {
    const { stocks, ...rest } = data;
    return this.prisma.product.create({
      data: {
        ...rest,
        stocks: stocks?.length
          ? {
              create: stocks.map((s: any) => ({
                warehouseId: s.warehouseId,
                quantity: Number(s.quantity) || 0,
              })),
            }
          : undefined,
      },
      include: { stocks: true },
    });
  }
  async update(id: string, data: any) {
    const { stocks, ...rest } = data;
    return this.prisma.$transaction(async (tx) => {
      // Update core product data
      const product = await tx.product.update({
        where: { id },
        data: rest,
      });

      // Handle stocks: delete existing and recreate or upsert.
      // Easiest is to delete all for this product and recreate if passed.
      if (stocks) {
        await tx.warehouseStock.deleteMany({ where: { productId: id } });
        if (stocks.length > 0) {
          await tx.warehouseStock.createMany({
            data: stocks.map((s: any) => ({
              productId: id,
              warehouseId: s.warehouseId,
              quantity: Number(s.quantity) || 0,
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

  private normalizeRow(row: any): any {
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
    const out: any = { ...row };
    for (const [label, key] of Object.entries(labelMap)) {
      if (out[label] !== undefined) {
        out[key] = out[label];
        delete out[label];
      }
    }
    return out;
  }

  async importBulk(rows: any[]) {
    const errors: string[] = [];
    let imported = 0;
    let defaultUnitId: string | null = null;

    for (let i = 0; i < rows.length; i++) {
      try {
        const row = this.normalizeRow(rows[i]);
        const nameEn = String(row.nameEn ?? '').trim();
        const nameAr = String(row.nameAr ?? '').trim();
        if (!nameEn || !nameAr) {
          errors.push(`Row ${i + 1}: nameEn and nameAr are required`);
          continue;
        }

        const sku = row.sku ? String(row.sku).trim() : null;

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

        const data: any = {
          nameEn,
          nameAr,
          ...(sku ? { sku } : {}),
          ...(row.categoryId ? { categoryId: String(row.categoryId) } : {}),
          ...(row.supplierId ? { supplierId: String(row.supplierId) } : {}),
          unitId: row.unitId ? String(row.unitId) : defaultUnitId,
          costPrice: Number(row.costPrice) || 0,
          profitType: row.profitType ? String(row.profitType) : 'amount',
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
      } catch (e: any) {
        errors.push(`Row ${i + 1}: ${e?.message || 'Unknown error'}`);
      }
    }

    return { imported, errors };
  }
}

@ApiTags('Products')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('products')
export class ProductsController {
  constructor(private readonly service: ProductsService) {}
  @Get() @Permissions('products', 'view') findAll() {
    return this.service.findAll();
  }
  @Get(':id') @Permissions('products', 'view') findOne(
    @Param('id') id: string,
  ) {
    return this.service.findOne(id);
  }
  @Post() @Permissions('products', 'create') create(@Body() data: any) {
    return this.service.create(data);
  }
  @Put(':id') @Permissions('products', 'edit') update(
    @Param('id') id: string,
    @Body() data: any,
  ) {
    return this.service.update(id, data);
  }
  @Delete(':id') @Permissions('products', 'delete') remove(
    @Param('id') id: string,
  ) {
    return this.service.remove(id);
  }
  @Post('import') @Permissions('products', 'import') importBulk(
    @Body() body: { rows: any[] },
  ) {
    return this.service.importBulk(body.rows);
  }
}

@Module({
  providers: [ProductsService],
  controllers: [ProductsController],
})
export class ProductsModule {}
