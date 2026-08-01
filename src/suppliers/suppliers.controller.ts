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
import { SuppliersService } from './suppliers.service';
import {
  CreateSupplierDto,
  UpdateSupplierDto,
  SupplierImportRow,
} from './suppliers.dto';

@ApiTags('Suppliers')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('suppliers')
export class SuppliersController {
  constructor(private readonly service: SuppliersService) {}

  @Get()
  @Permissions('suppliers', 'view')
  findAll() {
    return this.service.findAll();
  }

  @Get(':id/statement')
  @Permissions('suppliers', 'view')
  getStatement(@Param('id') id: string) {
    return this.service.getStatement(id);
  }

  @Get(':id')
  @Permissions('suppliers', 'view')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Post()
  @Permissions('suppliers', 'create')
  create(@Body() data: CreateSupplierDto) {
    return this.service.create(data);
  }

  @Post('import')
  @Permissions('suppliers', 'import')
  importBulk(@Body() body: { rows: SupplierImportRow[] }) {
    return this.service.importBulk(body.rows || []);
  }

  @Put(':id')
  @Permissions('suppliers', 'edit')
  update(@Param('id') id: string, @Body() data: UpdateSupplierDto) {
    return this.service.update(id, data);
  }

  @Delete(':id')
  @Permissions('suppliers', 'delete')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
