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
} from "@nestjs/common";
import { ApiTags, ApiBearerAuth } from "@nestjs/swagger";
import { PrismaService } from "../prisma/prisma.service";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { PermissionsGuard, Permissions } from "../auth/permission.guard";

@Injectable()
export class ClientsService {
    constructor(private prisma: PrismaService) { }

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
            orderBy: { date: "desc" },
        });
        const client = await this.prisma.client.findUnique({ where: { id } });
        return { invoices, totalDebt: client?.balance || 0 };
    }
}

@ApiTags("Clients")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller("clients")
export class ClientsController {
    constructor(private readonly service: ClientsService) { }

    @Get()
    @Permissions("clients", "view")
    findAll() {
        return this.service.findAll();
    }

    @Get(":id/statement")
    @Permissions("clients", "view")
    getStatement(@Param("id") id: string) {
        return this.service.getStatement(id);
    }

    @Get(":id")
    @Permissions("clients", "view")
    findOne(@Param("id") id: string) {
        return this.service.findOne(id);
    }

    @Post()
    @Permissions("clients", "create")
    create(@Body() data: any) {
        return this.service.create(data);
    }

    @Put(":id")
    @Permissions("clients", "edit")
    update(@Param("id") id: string, @Body() data: any) {
        return this.service.update(id, data);
    }

    @Delete(":id")
    @Permissions("clients", "delete")
    remove(@Param("id") id: string) {
        return this.service.remove(id);
    }
}

@Module({
    providers: [ClientsService],
    controllers: [ClientsController],
})
export class ClientsModule { }
