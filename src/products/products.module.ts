import { Injectable, Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Module } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { PrismaService } from '../prisma/prisma.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard, Permissions } from '../auth/permission.guard';

@Injectable()
export class ProductsService {
    constructor(private prisma: PrismaService) { }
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

            return tx.product.findUnique({ where: { id }, include: { stocks: true } });
        });
    }
    remove(id: string) { return this.prisma.product.delete({ where: { id } }); }

    async importBulk(rows: any[]) {
        // Basic bulk insert. Ideally should use Prisma.createMany and handling validation
        for (const row of rows) {
            await this.prisma.product.upsert({
                where: { sku: row.sku || 'N/A' },
                update: { ...row },
                create: {
                    ...row,
                    unitId: row.unitId || 'piece', // Default fallback for now
                    costPrice: parseFloat(row.costPrice) || 0,
                    sellingPrice: parseFloat(row.sellingPrice) || 0,
                }
            });
        }
    }
}

@ApiTags('Products')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('products')
export class ProductsController {
    constructor(private readonly service: ProductsService) { }
    @Get() @Permissions('products', 'view') findAll() { return this.service.findAll(); }
    @Get(':id') @Permissions('products', 'view') findOne(@Param('id') id: string) { return this.service.findOne(id); }
    @Post() @Permissions('products', 'create') create(@Body() data: any) { return this.service.create(data); }
    @Put(':id') @Permissions('products', 'edit') update(@Param('id') id: string, @Body() data: any) { return this.service.update(id, data); }
    @Delete(':id') @Permissions('products', 'delete') remove(@Param('id') id: string) { return this.service.remove(id); }
    @Post('import') @Permissions('products', 'import') importBulk(@Body() body: { rows: any[] }) { return this.service.importBulk(body.rows); }
}

@Module({
    providers: [ProductsService],
    controllers: [ProductsController],
})
export class ProductsModule { }
