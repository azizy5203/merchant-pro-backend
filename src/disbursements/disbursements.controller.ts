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
import { DisbursementsService } from './disbursements.service';
import { CreateDisbursementDto } from './disbursements.dto';
import { RequestWithUser } from '../common/types';

@ApiTags('Cash Disbursements')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('disbursements')
export class DisbursementsController {
  constructor(private readonly service: DisbursementsService) {}

  @Get()
  @Permissions('disbursements', 'view')
  findAll() {
    return this.service.findAll();
  }

  @Post()
  @Permissions('disbursements', 'create')
  create(@Body() data: CreateDisbursementDto, @Req() req: RequestWithUser) {
    return this.service.create(data, req.user?.id || 'system');
  }

  @Patch(':id/approve')
  @Permissions('disbursements', 'edit')
  approve(@Param('id') id: string, @Req() req: RequestWithUser) {
    return this.service.approve(id, req.user?.id || 'system');
  }

  @Patch(':id/reject')
  @Permissions('disbursements', 'edit')
  reject(@Param('id') id: string, @Req() req: RequestWithUser) {
    return this.service.reject(id, req.user?.id || 'system');
  }
}
