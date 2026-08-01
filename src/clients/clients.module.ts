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
export class ClientsService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.client.findMany();
  }

  findOne(id: string) {
    return this.prisma.client.findUnique({ where: { id } });
  }

  create(data: any) {
    return this.prisma.client.create({
      data: {
        ...data,
        balance: data.balance ? Number(data.balance) : 0,
      },
    });
  }

  update(id: string, data: any) {
    return this.prisma.client.update({
      where: { id },
      data: {
        ...data,
        balance: data.balance !== undefined ? Number(data.balance) : undefined,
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

  private normalizeRow(row: any): any {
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
    const out: any = { ...row };
    for (const [label, key] of Object.entries(labelMap)) {
      if (out[label] !== undefined) {
        out[key] = out[label];
        delete out[label];
      }
    }
    return out;
  }

  async importBulk(rows: any[]) {
    const errors: string[] = [];
    let imported = 0;
    for (let i = 0; i < rows.length; i++) {
      try {
        const row = this.normalizeRow(rows[i]);
        const name = String(row.name ?? '').trim();
        if (!name) {
          errors.push(`Row ${i + 1}: name is required`);
          continue;
        }
        await this.prisma.client.create({
          data: {
            name,
            companyName: row.companyName ? String(row.companyName) : null,
            phone: row.phone ? String(row.phone) : null,
            email: row.email ? String(row.email) : null,
            address: row.address ? String(row.address) : null,
            city: row.city ? String(row.city) : null,
            clientType: row.clientType ? String(row.clientType) : 'wholesale',
            status: true,
          },
        });
        imported++;
      } catch (e: any) {
        errors.push(`Row ${i + 1}: ${e?.message || 'Unknown error'}`);
      }
    }
    return { imported, errors };
  }
}

@ApiTags('Clients')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('clients')
export class ClientsController {
  constructor(private readonly service: ClientsService) {}

  @Get()
  @Permissions('clients', 'view')
  findAll() {
    return this.service.findAll();
  }

  @Get(':id/statement')
  @Permissions('clients', 'view')
  getStatement(@Param('id') id: string) {
    return this.service.getStatement(id);
  }

  @Get(':id')
  @Permissions('clients', 'view')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Post()
  @Permissions('clients', 'create')
  create(@Body() data: any) {
    return this.service.create(data);
  }

  @Post('import')
  @Permissions('clients', 'import')
  importBulk(@Body() body: { rows: any[] }) {
    return this.service.importBulk(body.rows || []);
  }

  @Put(':id')
  @Permissions('clients', 'edit')
  update(@Param('id') id: string, @Body() data: any) {
    return this.service.update(id, data);
  }

  @Delete(':id')
  @Permissions('clients', 'delete')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}

@Module({
  providers: [ClientsService],
  controllers: [ClientsController],
})
export class ClientsModule {}
