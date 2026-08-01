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
import { CategoriesService } from './categories.service';
import { CreateCategoryDto, UpdateCategoryDto } from './categories.dto';

@ApiTags('Categories')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('categories')
export class CategoriesController {
  constructor(private readonly service: CategoriesService) {}

  @Get()
  @Permissions('categories', 'view')
  findAll() {
    return this.service.findAll();
  }

  @Post()
  @Permissions('categories', 'create')
  create(@Body() data: CreateCategoryDto) {
    return this.service.create(data);
  }

  @Put(':id')
  @Permissions('categories', 'edit')
  update(@Param('id') id: string, @Body() data: UpdateCategoryDto) {
    return this.service.update(id, data);
  }

  @Delete(':id')
  @Permissions('categories', 'delete')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
