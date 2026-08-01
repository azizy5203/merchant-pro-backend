import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import {
  CreateSupplierDto,
  UpdateSupplierDto,
  SupplierImportRow,
} from './suppliers.dto';
import { ImportResult } from '../common/types';
import { toStringValue } from '../common/string';

@Injectable()
export class SuppliersService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.supplier.findMany();
  }

  findOne(id: string) {
    return this.prisma.supplier.findUnique({ where: { id } });
  }

  create(data: CreateSupplierDto) {
    return this.prisma.supplier.create({
      data: {
        name: data.name,
        ...(data.companyName !== undefined
          ? { companyName: data.companyName }
          : {}),
        ...(data.phone !== undefined ? { phone: data.phone } : {}),
        ...(data.email !== undefined ? { email: data.email } : {}),
        ...(data.address !== undefined ? { address: data.address } : {}),
        ...(data.city !== undefined ? { city: data.city } : {}),
        ...(data.notes !== undefined ? { notes: data.notes } : {}),
        ...(data.status !== undefined ? { status: data.status } : {}),
        balance: data.balance !== undefined ? Number(data.balance) : 0,
      },
    });
  }

  update(id: string, data: UpdateSupplierDto) {
    return this.prisma.supplier.update({
      where: { id },
      data: {
        ...(data.name !== undefined ? { name: data.name } : {}),
        ...(data.companyName !== undefined
          ? { companyName: data.companyName }
          : {}),
        ...(data.phone !== undefined ? { phone: data.phone } : {}),
        ...(data.email !== undefined ? { email: data.email } : {}),
        ...(data.address !== undefined ? { address: data.address } : {}),
        ...(data.city !== undefined ? { city: data.city } : {}),
        ...(data.notes !== undefined ? { notes: data.notes } : {}),
        ...(data.status !== undefined ? { status: data.status } : {}),
        ...(data.balance !== undefined
          ? { balance: Number(data.balance) }
          : {}),
      },
    });
  }

  remove(id: string) {
    return this.prisma.supplier.delete({ where: { id } });
  }

  async getStatement(id: string) {
    const invoices = await this.prisma.purchase.findMany({
      where: { supplierId: id },
      orderBy: { date: 'desc' },
    });
    const supplier = await this.prisma.supplier.findUnique({ where: { id } });
    return { invoices, totalDebt: supplier?.balance || 0 };
  }

  private normalizeRow(row: SupplierImportRow): Record<string, unknown> {
    if (!row || typeof row !== 'object') return {};
    const labelMap: Record<string, string> = {
      Name: 'name',
      CompanyName: 'companyName',
      Phone: 'phone',
      Email: 'email',
      Address: 'address',
      City: 'city',
      Notes: 'notes',
    };
    const out: Record<string, unknown> = { ...row };
    for (const [label, key] of Object.entries(labelMap)) {
      if (out[label] !== undefined) {
        out[key] = out[label];
        delete out[label];
      }
    }
    return out;
  }

  async importBulk(rows: SupplierImportRow[]): Promise<ImportResult> {
    const errors: string[] = [];
    let imported = 0;
    for (let i = 0; i < rows.length; i++) {
      try {
        const row = this.normalizeRow(rows[i]);
        const name = toStringValue(row.name).trim();
        if (!name) {
          errors.push(`Row ${i + 1}: name is required`);
          continue;
        }
        await this.prisma.supplier.create({
          data: {
            name,
            companyName: row.companyName
              ? toStringValue(row.companyName)
              : null,
            phone: row.phone ? toStringValue(row.phone) : null,
            email: row.email ? toStringValue(row.email) : null,
            address: row.address ? toStringValue(row.address) : null,
            city: row.city ? toStringValue(row.city) : null,
            notes: row.notes ? toStringValue(row.notes) : null,
            status: true,
          },
        });
        imported++;
      } catch (e) {
        const message = e instanceof Error ? e.message : 'Unknown error';
        errors.push(`Row ${i + 1}: ${message}`);
      }
    }
    return { imported, errors };
  }
}
