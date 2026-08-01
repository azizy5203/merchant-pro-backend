import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDisbursementDto } from './disbursements.dto';

@Injectable()
export class DisbursementsService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.disbursement.findMany({
      include: { requester: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  create(data: CreateDisbursementDto, userId: string) {
    return this.prisma.disbursement.create({
      data: {
        amount: Number(data.amount) || 0,
        reason: data.reason,
        category: data.category,
        ...(data.notes !== undefined ? { notes: data.notes } : {}),
        ...(data.status !== undefined ? { status: data.status } : {}),
        requesterId: userId,
      },
    });
  }

  async approve(id: string, userId: string) {
    return this.prisma.disbursement.update({
      where: { id },
      data: { status: 'approved', approverId: userId },
    });
  }

  async reject(id: string, userId: string) {
    return this.prisma.disbursement.update({
      where: { id },
      data: { status: 'rejected', approverId: userId },
    });
  }
}
