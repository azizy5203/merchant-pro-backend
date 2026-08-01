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
  create(data: any) {
    return this.prisma.warehouse.create({ data });
  }
  update(id: string, data: any) {
    return this.prisma.warehouse.update({ where: { id }, data });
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

@ApiTags('Warehouses')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('warehouses')
export class WarehousesController {
  constructor(private readonly service: WarehousesService) {}
  @Get() @Permissions('warehouses', 'view') findAll() {
    return this.service.findAll();
  }
  @Get(':id/stock') @Permissions('warehouses', 'view') getStock(
    @Param('id') id: string,
  ) {
    return this.service.getStock(id);
  }
  @Get(':id') @Permissions('warehouses', 'view') findOne(
    @Param('id') id: string,
  ) {
    return this.service.findOne(id);
  }
  @Post() @Permissions('warehouses', 'create') create(@Body() data: any) {
    return this.service.create(data);
  }
  @Put(':id') @Permissions('warehouses', 'edit') update(
    @Param('id') id: string,
    @Body() data: any,
  ) {
    return this.service.update(id, data);
  }
  @Delete(':id') @Permissions('warehouses', 'delete') remove(
    @Param('id') id: string,
  ) {
    return this.service.remove(id);
  }
}

@Module({
  providers: [WarehousesService],
  controllers: [WarehousesController],
})
export class WarehousesModule {}
