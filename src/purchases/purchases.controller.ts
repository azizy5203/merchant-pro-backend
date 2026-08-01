import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  UseGuards,
  Req,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard, Permissions } from '../auth/permission.guard';
import { PurchasesService } from './purchases.service';
import { CreatePurchaseDto } from './purchases.dto';
import { RequestWithUser } from '../common/types';

@ApiTags('Purchase Invoices')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('purchases')
export class PurchasesController {
  constructor(private readonly service: PurchasesService) {}

  @Get()
  @Permissions('purchases', 'view')
  async findAll() {
    return this.service.findAll();
  }

  @Post()
  @Permissions('purchases', 'create')
  async create(@Body() data: CreatePurchaseDto, @Req() req: RequestWithUser) {
    return this.service.create(data, req.user?.id || 'system');
  }

  @Patch(':id/void')
  @Permissions('purchases', 'edit')
  async void(@Param('id') id: string, @Req() req: RequestWithUser) {
    return this.service.void(id, req.user?.id || 'system');
  }
}
