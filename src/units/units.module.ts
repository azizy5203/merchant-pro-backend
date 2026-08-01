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
export class UnitsService {
  constructor(private prisma: PrismaService) {}
  findAll() {
    return this.prisma.unit.findMany();
  }
  findOne(id: string) {
    return this.prisma.unit.findUnique({ where: { id } });
  }
  create(data: any) {
    return this.prisma.unit.create({ data });
  }
  update(id: string, data: any) {
    return this.prisma.unit.update({ where: { id }, data });
  }
  remove(id: string) {
    return this.prisma.unit.delete({ where: { id } });
  }
}

@ApiTags('Units')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('units')
export class UnitsController {
  constructor(private readonly service: UnitsService) {}
  @Get() @Permissions('units', 'view') findAll() {
    return this.service.findAll();
  }
  @Post() @Permissions('units', 'create') create(@Body() data: any) {
    return this.service.create(data);
  }
  @Put(':id') @Permissions('units', 'edit') update(
    @Param('id') id: string,
    @Body() data: any,
  ) {
    return this.service.update(id, data);
  }
  @Delete(':id') @Permissions('units', 'delete') remove(
    @Param('id') id: string,
  ) {
    return this.service.remove(id);
  }
}

@Module({
  providers: [UnitsService],
  controllers: [UnitsController],
})
export class UnitsModule {}
