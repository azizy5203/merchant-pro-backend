import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Permissions, PermissionsGuard } from '../auth/permission.guard';
import { DashboardService } from './dashboard.service';

@ApiTags('Dashboard')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly service: DashboardService) {}

  @Get('kpi')
  @Permissions('dashboard', 'view')
  getKPI() {
    return this.service.getKPI();
  }

  @Get('sales-chart')
  @Permissions('dashboard', 'view')
  getSalesChart() {
    return this.service.getSalesChart();
  }

  @Get('top-products')
  @Permissions('dashboard', 'view')
  getTopProducts() {
    return this.service.getTopProducts();
  }

  @Get('low-stock')
  @Permissions('dashboard', 'view')
  getLowStock() {
    return this.service.getLowStock();
  }

  @Get('recent-sales')
  @Permissions('dashboard', 'view')
  getRecentSales() {
    return this.service.getRecentSales();
  }

  @Get('pending-invoices')
  @Permissions('dashboard', 'view')
  getPendingInvoices() {
    return this.service.getPendingInvoices();
  }

  @Get('top-clients')
  @Permissions('dashboard', 'view')
  getTopClients() {
    return this.service.getTopClients();
  }
}
