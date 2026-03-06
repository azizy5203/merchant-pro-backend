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
export class SuppliersService {
    constructor(private prisma: PrismaService) { }

    findAll() {
        return this.prisma.supplier.findMany();
    }

    findOne(id: string) {
        return this.prisma.supplier.findUnique({ where: { id } });
    }

    create(data: any) {
        return this.prisma.supplier.create({
            data: {
                ...data,
                balance: data.balance ? Number(data.balance) : 0,
            },
        });
    }

    update(id: string, data: any) {
        return this.prisma.supplier.update({
            where: { id },
            data: {
                ...data,
                balance: data.balance !== undefined ? Number(data.balance) : undefined,
            },
        });
    }

    remove(id: string) {
        return this.prisma.supplier.delete({ where: { id } });
    }

    async getStatement(id: string) {
        const invoices = await this.prisma.purchase.findMany({
            where: { supplierId: id },
            orderBy: { date: "desc" },
        });
        const supplier = await this.prisma.supplier.findUnique({ where: { id } });
        return { invoices, totalDebt: supplier?.balance || 0 };
    }
}

@ApiTags("Suppliers")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller("suppliers")
export class SuppliersController {
    constructor(private readonly service: SuppliersService) { }

    @Get()
    @Permissions("suppliers", "view")
    findAll() {
        return this.service.findAll();
    }

    @Get(":id/statement")
    @Permissions("suppliers", "view")
    getStatement(@Param("id") id: string) {
        return this.service.getStatement(id);
    }

    @Get(":id")
    @Permissions("suppliers", "view")
    findOne(@Param("id") id: string) {
        return this.service.findOne(id);
    }

    @Post()
    @Permissions("suppliers", "create")
    create(@Body() data: any) {
        return this.service.create(data);
    }

    @Put(":id")
    @Permissions("suppliers", "edit")
    update(@Param("id") id: string, @Body() data: any) {
        return this.service.update(id, data);
    }

    @Delete(":id")
    @Permissions("suppliers", "delete")
    remove(@Param("id") id: string) {
        return this.service.remove(id);
    }
}

@Module({
    providers: [SuppliersService],
    controllers: [SuppliersController],
})
export class SuppliersModule { }
