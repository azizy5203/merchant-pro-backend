import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditLogService } from '../audit-logs/audit-log.service';
import { CreatePurchaseDto } from './purchases.dto';

@Injectable()
export class PurchasesService {
  constructor(
    private prisma: PrismaService,
    private audit: AuditLogService,
  ) {}

  async findAll() {
    return this.prisma.purchase.findMany({
      include: { supplier: true, warehouse: true },
      orderBy: { date: 'desc' },
    });
  }

  async create(data: CreatePurchaseDto, userId: string) {
    const { lines, ...header } = data;

    return this.prisma.$transaction(async (tx) => {
      // 1. Create Purchase
      const purchase = await tx.purchase.create({
        data: {
          supplierId: header.supplierId,
          warehouseId: header.warehouseId,
          invoiceNumber: header.invoiceNumber,
          ...(header.date !== undefined ? { date: new Date(header.date) } : {}),
          ...(header.notes !== undefined ? { notes: header.notes } : {}),
          ...(header.status !== undefined ? { status: header.status } : {}),
          grandTotal: Number(header.grandTotal) || 0,
          remaining: Number(header.remaining) || 0,
          paidAmount: Number(header.paidAmount) || 0,
          lines: {
            create: lines.map((l) => ({
              productId: l.productId,
              qty: Number(l.qty) || 0,
              unitCost: Number(l.unitCost) || 0,
              lineTotal: (Number(l.qty) || 0) * (Number(l.unitCost) || 0),
            })),
          },
        },
      });

      // 2. Increase Stock
      for (const line of lines) {
        await tx.warehouseStock.upsert({
          where: {
            warehouseId_productId: {
              warehouseId: header.warehouseId,
              productId: line.productId,
            },
          },
          update: { quantity: { increment: Number(line.qty) || 0 } },
          create: {
            warehouseId: header.warehouseId,
            productId: line.productId,
            quantity: Number(line.qty) || 0,
          },
        });

        // 3. Update Product Cost Price
        await tx.product.update({
          where: { id: line.productId },
          data: { costPrice: Number(line.unitCost) || 0 },
        });

        await tx.stockMovement.create({
          data: {
            productId: line.productId,
            toWarehouseId: header.warehouseId,
            quantity: Number(line.qty) || 0,
            type: 'IN',
            reason: `Purchase ${header.invoiceNumber}`,
            referenceId: purchase.id,
          },
        });
      }

      // 4. Update Supplier Balance (Merchant's debt)
      const remainingValue = Number(header.remaining) || 0;
      if (remainingValue > 0) {
        await tx.supplier.update({
          where: { id: header.supplierId },
          data: { balance: { increment: remainingValue } },
        });
      }

      await this.audit.log(userId, 'CREATE', 'Purchase', purchase.id, purchase);
      return purchase;
    });
  }

  async void(id: string, userId: string) {
    return this.prisma.$transaction(async (tx) => {
      const purchase = await tx.purchase.findUnique({
        where: { id },
        include: { lines: true },
      });
      if (!purchase || purchase.status === 'voided')
        throw new BadRequestException('Purchase not found or already voided');

      await tx.purchase.update({ where: { id }, data: { status: 'voided' } });

      for (const line of purchase.lines) {
        const stock = await tx.warehouseStock.findUnique({
          where: {
            warehouseId_productId: {
              warehouseId: purchase.warehouseId,
              productId: line.productId,
            },
          },
        });

        if (stock) {
          await tx.warehouseStock.update({
            where: { id: stock.id },
            data: { quantity: { decrement: line.qty } },
          });
        }

        await tx.stockMovement.create({
          data: {
            productId: line.productId,
            fromWarehouseId: purchase.warehouseId,
            quantity: line.qty,
            type: 'OUT',
            reason: `Voided Purchase ${purchase.invoiceNumber}`,
            referenceId: purchase.id,
          },
        });
      }

      if (Number(purchase.remaining) > 0) {
        await tx.supplier.update({
          where: { id: purchase.supplierId },
          data: { balance: { decrement: Number(purchase.remaining) } },
        });
      }

      await this.audit.log(userId, 'VOID', 'Purchase', purchase.id, {
        reason: 'System Void',
      });
      return purchase;
    });
  }
}
