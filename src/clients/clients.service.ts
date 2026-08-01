import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import {
  CreateClientDto,
  UpdateClientDto,
  ClientImportRow,
} from './clients.dto';
import { ImportResult } from '../common/types';
import { toStringValue } from '../common/string';

@Injectable()
export class ClientsService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.client.findMany();
  }

  findOne(id: string) {
    return this.prisma.client.findUnique({ where: { id } });
  }

  create(data: CreateClientDto) {
    return this.prisma.client.create({
      data: {
        name: data.name,
        ...(data.companyName !== undefined
          ? { companyName: data.companyName }
          : {}),
        ...(data.phone !== undefined ? { phone: data.phone } : {}),
        ...(data.email !== undefined ? { email: data.email } : {}),
        ...(data.address !== undefined ? { address: data.address } : {}),
        ...(data.city !== undefined ? { city: data.city } : {}),
        ...(data.clientType !== undefined
          ? { clientType: data.clientType }
          : {}),
        ...(data.notes !== undefined ? { notes: data.notes } : {}),
        ...(data.status !== undefined ? { status: data.status } : {}),
        balance: data.balance !== undefined ? Number(data.balance) : 0,
      },
    });
  }

  update(id: string, data: UpdateClientDto) {
    return this.prisma.client.update({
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
        ...(data.clientType !== undefined
          ? { clientType: data.clientType }
          : {}),
        ...(data.notes !== undefined ? { notes: data.notes } : {}),
        ...(data.status !== undefined ? { status: data.status } : {}),
        ...(data.balance !== undefined
          ? { balance: Number(data.balance) }
          : {}),
      },
    });
  }

  remove(id: string) {
    return this.prisma.client.delete({ where: { id } });
  }

  async getStatement(id: string) {
    const invoices = await this.prisma.invoice.findMany({
      where: { clientId: id },
      orderBy: { date: 'desc' },
    });
    const client = await this.prisma.client.findUnique({ where: { id } });
    return { invoices, totalDebt: client?.balance || 0 };
  }

  private normalizeRow(row: ClientImportRow): Record<string, unknown> {
    if (!row || typeof row !== 'object') return {};
    const labelMap: Record<string, string> = {
      Name: 'name',
      CompanyName: 'companyName',
      Phone: 'phone',
      Email: 'email',
      Address: 'address',
      City: 'city',
      ClientType: 'clientType',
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

  async importBulk(rows: ClientImportRow[]): Promise<ImportResult> {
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
        await this.prisma.client.create({
          data: {
            name,
            companyName: row.companyName
              ? toStringValue(row.companyName)
              : null,
            phone: row.phone ? toStringValue(row.phone) : null,
            email: row.email ? toStringValue(row.email) : null,
            address: row.address ? toStringValue(row.address) : null,
            city: row.city ? toStringValue(row.city) : null,
            clientType: row.clientType
              ? toStringValue(row.clientType)
              : 'wholesale',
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
