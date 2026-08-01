"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClientsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const string_1 = require("../common/string");
let ClientsService = class ClientsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    findAll() {
        return this.prisma.client.findMany();
    }
    findOne(id) {
        return this.prisma.client.findUnique({ where: { id } });
    }
    create(data) {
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
    update(id, data) {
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
    remove(id) {
        return this.prisma.client.delete({ where: { id } });
    }
    async getStatement(id) {
        const invoices = await this.prisma.invoice.findMany({
            where: { clientId: id },
            orderBy: { date: 'desc' },
        });
        const client = await this.prisma.client.findUnique({ where: { id } });
        return { invoices, totalDebt: client?.balance || 0 };
    }
    normalizeRow(row) {
        if (!row || typeof row !== 'object')
            return {};
        const labelMap = {
            Name: 'name',
            CompanyName: 'companyName',
            Phone: 'phone',
            Email: 'email',
            Address: 'address',
            City: 'city',
            ClientType: 'clientType',
            Notes: 'notes',
        };
        const out = { ...row };
        for (const [label, key] of Object.entries(labelMap)) {
            if (out[label] !== undefined) {
                out[key] = out[label];
                delete out[label];
            }
        }
        return out;
    }
    async importBulk(rows) {
        const errors = [];
        let imported = 0;
        for (let i = 0; i < rows.length; i++) {
            try {
                const row = this.normalizeRow(rows[i]);
                const name = (0, string_1.toStringValue)(row.name).trim();
                if (!name) {
                    errors.push(`Row ${i + 1}: name is required`);
                    continue;
                }
                await this.prisma.client.create({
                    data: {
                        name,
                        companyName: row.companyName
                            ? (0, string_1.toStringValue)(row.companyName)
                            : null,
                        phone: row.phone ? (0, string_1.toStringValue)(row.phone) : null,
                        email: row.email ? (0, string_1.toStringValue)(row.email) : null,
                        address: row.address ? (0, string_1.toStringValue)(row.address) : null,
                        city: row.city ? (0, string_1.toStringValue)(row.city) : null,
                        clientType: row.clientType
                            ? (0, string_1.toStringValue)(row.clientType)
                            : 'wholesale',
                        status: true,
                    },
                });
                imported++;
            }
            catch (e) {
                const message = e instanceof Error ? e.message : 'Unknown error';
                errors.push(`Row ${i + 1}: ${message}`);
            }
        }
        return { imported, errors };
    }
};
exports.ClientsService = ClientsService;
exports.ClientsService = ClientsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ClientsService);
//# sourceMappingURL=clients.service.js.map