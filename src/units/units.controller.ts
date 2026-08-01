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
import { UnitsService } from './units.service';
import { CreateUnitDto, UpdateUnitDto } from './units.dto';

@ApiTags('Units')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('units')
export class UnitsController {
  constructor(private readonly service: UnitsService) {}

  @Get()
  @Permissions('units', 'view')
  findAll() {
    return this.service.findAll();
  }

  @Post()
  @Permissions('units', 'create')
  create(@Body() data: CreateUnitDto) {
    return this.service.create(data);
  }

  @Put(':id')
  @Permissions('units', 'edit')
  update(@Param('id') id: string, @Body() data: UpdateUnitDto) {
    return this.service.update(id, data);
  }

  @Delete(':id')
  @Permissions('units', 'delete')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
