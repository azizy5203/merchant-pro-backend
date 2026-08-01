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
import { ClientsService } from './clients.service';
import {
  CreateClientDto,
  UpdateClientDto,
  ClientImportRow,
} from './clients.dto';

@ApiTags('Clients')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('clients')
export class ClientsController {
  constructor(private readonly service: ClientsService) {}

  @Get()
  @Permissions('clients', 'view')
  findAll() {
    return this.service.findAll();
  }

  @Get(':id/statement')
  @Permissions('clients', 'view')
  getStatement(@Param('id') id: string) {
    return this.service.getStatement(id);
  }

  @Get(':id')
  @Permissions('clients', 'view')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Post()
  @Permissions('clients', 'create')
  create(@Body() data: CreateClientDto) {
    return this.service.create(data);
  }

  @Post('import')
  @Permissions('clients', 'import')
  importBulk(@Body() body: { rows: ClientImportRow[] }) {
    return this.service.importBulk(body.rows || []);
  }

  @Put(':id')
  @Permissions('clients', 'edit')
  update(@Param('id') id: string, @Body() data: UpdateClientDto) {
    return this.service.update(id, data);
  }

  @Delete(':id')
  @Permissions('clients', 'delete')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
