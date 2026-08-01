import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Permissions, PermissionsGuard } from '../auth/permission.guard';
import { ReportsService } from './reports.service';

@ApiTags('Reports')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('reports')
export class ReportsController {
  constructor(private readonly service: ReportsService) {}

  @Get('sales')
  @Permissions('reports', 'view')
  getSales(@Query('from') from?: string, @Query('to') to?: string) {
    return this.service.getSalesReport(from, to);
  }

  @Get('products')
  @Permissions('reports', 'view')
  getProducts() {
    return this.service.getProductsReport();
  }

  @Get('profit')
  @Permissions('reports', 'view')
  getProfit(@Query('from') from?: string, @Query('to') to?: string) {
    return this.service.getProfitReport(from, to);
  }

  @Get('client-debt')
  @Permissions('reports', 'view')
  getClientDebt(@Query('from') from?: string, @Query('to') to?: string) {
    return this.service.getDebtReport('client', from, to);
  }

  @Get('supplier-debt')
  @Permissions('reports', 'view')
  getSupplierDebt(@Query('from') from?: string, @Query('to') to?: string) {
    return this.service.getDebtReport('supplier', from, to);
  }
}
