import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard, Permissions } from '../auth/permission.guard';
import { WarehousesService } from './warehouses.service';
import { CreateWarehouseDto, UpdateWarehouseDto } from './warehouses.dto';

@ApiTags('Warehouses')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('warehouses')
export class WarehousesController {
  constructor(private readonly service: WarehousesService) {}

  @Get()
  @Permissions('warehouses', 'view')
  findAll() {
    return this.service.findAll();
  }

  @Get(':id/stock')
  @Permissions('warehouses', 'view')
  getStock(@Param('id') id: string) {
    return this.service.getStock(id);
  }

  @Get(':id')
  @Permissions('warehouses', 'view')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Post()
  @Permissions('warehouses', 'create')
  create(@Body() data: CreateWarehouseDto) {
    return this.service.create(data);
  }

  @Put(':id')
  @Permissions('warehouses', 'edit')
  update(@Param('id') id: string, @Body() data: UpdateWarehouseDto) {
    return this.service.update(id, data);
  }

  @Delete(':id')
  @Permissions('warehouses', 'delete')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
