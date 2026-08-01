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
import { InvoicesService } from './invoices.service';
import { CreateInvoiceDto } from './invoices.dto';
import { RequestWithUser } from '../common/types';

@ApiTags('Invoices')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('invoices')
export class InvoicesController {
  constructor(private readonly service: InvoicesService) {}

  @Get()
  @Permissions('invoices', 'view')
  findAll() {
    return this.service.findAll();
  }

  @Post()
  @Permissions('invoices', 'create')
  async create(@Body() data: CreateInvoiceDto, @Req() req: RequestWithUser) {
    return this.service.create(data, req.user?.id || 'system');
  }

  @Patch(':id/void')
  @Permissions('invoices', 'edit')
  async void(@Param('id') id: string, @Req() req: RequestWithUser) {
    return this.service.void(id, req.user?.id || 'system');
  }
}
