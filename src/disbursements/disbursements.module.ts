import { Module } from '@nestjs/common';
import { DisbursementsService } from './disbursements.service';
import { DisbursementsController } from './disbursements.controller';

@Module({
  providers: [DisbursementsService],
  controllers: [DisbursementsController],
})
export class DisbursementsModule {}
