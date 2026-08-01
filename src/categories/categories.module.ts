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
export class CategoriesService {
  constructor(private prisma: PrismaService) {}
  findAll() {
    return this.prisma.category.findMany({ include: { parent: true } });
  }
  findOne(id: string) {
    return this.prisma.category.findUnique({
      where: { id },
      include: { parent: true, children: true },
    });
  }
  create(data: any) {
    return this.prisma.category.create({ data });
  }
  update(id: string, data: any) {
    return this.prisma.category.update({ where: { id }, data });
  }
  remove(id: string) {
    return this.prisma.category.delete({ where: { id } });
  }
}

@ApiTags('Categories')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('categories')
export class CategoriesController {
  constructor(private readonly service: CategoriesService) {}
  @Get() @Permissions('categories', 'view') findAll() {
    return this.service.findAll();
  }
  @Post() @Permissions('categories', 'create') create(@Body() data: any) {
    return this.service.create(data);
  }
  @Put(':id') @Permissions('categories', 'edit') update(
    @Param('id') id: string,
    @Body() data: any,
  ) {
    return this.service.update(id, data);
  }
  @Delete(':id') @Permissions('categories', 'delete') remove(
    @Param('id') id: string,
  ) {
    return this.service.remove(id);
  }
}

@Module({
  providers: [CategoriesService],
  controllers: [CategoriesController],
})
export class CategoriesModule {}
