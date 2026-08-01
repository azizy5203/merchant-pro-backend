import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditLogService } from '../audit-logs/audit-log.service';
import { CreateInvoiceDto } from './invoices.dto';

@Injectable()
export class InvoicesService {
  constructor(
    private prisma: PrismaService,
    private audit: AuditLogService,
  ) {}

  async findAll() {
    return this.prisma.invoice.findMany({
      include: { client: true, warehouse: true },
      orderBy: { date: 'desc' },
    });
  }

  async create(data: CreateInvoiceDto, userId: string) {
    const { lines, ...header } = data;

    return this.prisma.$transaction(async (tx) => {
      // 1. Create the Invoice
      const invoice = await tx.invoice.create({
        data: {
          clientId: header.clientId,
          warehouseId: header.warehouseId,
          invoiceNumber: header.invoiceNumber,
          subtotal: header.subtotal,
          ...(header.date !== undefined ? { date: new Date(header.date) } : {}),
          ...(header.notes !== undefined ? { notes: header.notes } : {}),
          ...(header.status !== undefined ? { status: header.status } : {}),
          ...(header.discountAmount !== undefined
            ? { discountAmount: header.discountAmount }
            : {}),
          ...(header.discountType !== undefined
            ? { discountType: header.discountType }
            : {}),
          discountValue: Number(header.discountValue) || 0,
          grandTotal: Number(header.grandTotal) || 0,
          paidAmount: Number(header.paidAmount) || 0,
          remaining: Number(header.remaining) || 0,
          lines: {
            create: lines.map((l) => ({
              productId: l.productId,
              qty: Number(l.qty) || 0,
              unitPrice: Number(l.unitPrice) || 0,
              profitPerUnit: Number(l.profitPerUnit) || 0,
              lineTotal: Number(l.lineTotal) || 0,
            })),
          },
        },
      });

      // 2. Adjust Stock for each line at the specific warehouse
      for (const line of lines) {
        const stock = await tx.warehouseStock.findUnique({
          where: {
            warehouseId_productId: {
              warehouseId: header.warehouseId,
              productId: line.productId,
            },
          },
        });

        const qtyToDeduct = Number(line.qty) || 0;
        if (!stock || stock.quantity < qtyToDeduct) {
          throw new BadRequestException(
            `Insufficient stock for product ID ${line.productId} in the selected warehouse`,
          );
        }

        await tx.warehouseStock.update({
          where: { id: stock.id },
          data: { quantity: { decrement: qtyToDeduct } },
        });

        // Log movement
        await tx.stockMovement.create({
          data: {
            productId: line.productId,
            fromWarehouseId: header.warehouseId,
            quantity: qtyToDeduct,
            type: 'OUT',
            reason: `Invoice ${header.invoiceNumber}`,
            referenceId: invoice.id,
          },
        });
      }

      // 3. Update Client Balance if there's a remaining amount
      const remainingValue = Number(header.remaining) || 0;
      if (remainingValue > 0) {
        await tx.client.update({
          where: { id: header.clientId },
          data: { balance: { increment: remainingValue } },
        });
      }

      await this.audit.log(userId, 'CREATE', 'Invoice', invoice.id, invoice);
      return invoice;
    });
  }

  async void(id: string, userId: string) {
    return this.prisma.$transaction(async (tx) => {
      const invoice = await tx.invoice.findUnique({
        where: { id },
        include: { lines: true },
      });
      if (!invoice || invoice.status === 'voided')
        throw new BadRequestException('Invoice not found or already voided');

      // 1. Mark as voided
      await tx.invoice.update({ where: { id }, data: { status: 'voided' } });

      // 2. Restore Stock
      for (const line of invoice.lines) {
        await tx.warehouseStock.upsert({
          where: {
            warehouseId_productId: {
              warehouseId: invoice.warehouseId,
              productId: line.productId,
            },
          },
          update: { quantity: { increment: line.qty } },
          create: {
            warehouseId: invoice.warehouseId,
            productId: line.productId,
            quantity: line.qty,
          },
        });

        await tx.stockMovement.create({
          data: {
            productId: line.productId,
            toWarehouseId: invoice.warehouseId,
            quantity: line.qty,
            type: 'IN',
            reason: `Voided Invoice ${invoice.invoiceNumber}`,
            referenceId: invoice.id,
          },
        });
      }

      // 3. Deduct from client balance
      const remainingValue = Number(invoice.remaining) || 0;
      if (remainingValue > 0) {
        await tx.client.update({
          where: { id: invoice.clientId },
          data: { balance: { decrement: remainingValue } },
        });
      }

      await this.audit.log(userId, 'VOID', 'Invoice', invoice.id, {
        reason: 'System Void',
      });
      return invoice;
    });
  }
}
