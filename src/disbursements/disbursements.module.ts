import {
    Injectable,
    Controller,
    Get,
    Post,
    Patch,
    Body,
    Param,
    UseGuards,
    Module,
    Req,
} from "@nestjs/common";
import { ApiTags, ApiBearerAuth } from "@nestjs/swagger";
import { PrismaService } from "../prisma/prisma.service";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { PermissionsGuard, Permissions } from "../auth/permission.guard";

@Injectable()
export class DisbursementsService {
    constructor(private prisma: PrismaService) { }

    findAll() {
        return this.prisma.disbursement.findMany({
            include: { requester: true },
            orderBy: { createdAt: "desc" },
        });
    }

    create(data: any, userId: string) {
        return this.prisma.disbursement.create({
            data: {
                ...data,
                amount: Number(data.amount) || 0,
                requesterId: userId,
            },
        });
    }

    async approve(id: string, userId: string) {
        return this.prisma.disbursement.update({
            where: { id },
            data: { status: "approved", approverId: userId },
        });
    }

    async reject(id: string, userId: string) {
        return this.prisma.disbursement.update({
            where: { id },
            data: { status: "rejected", approverId: userId },
        });
    }
}

@ApiTags("Cash Disbursements")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller("disbursements")
export class DisbursementsController {
    constructor(private readonly service: DisbursementsService) { }

    @Get()
    @Permissions("disbursements", "view")
    findAll() {
        return this.service.findAll();
    }

    @Post()
    @Permissions("disbursements", "create")
    create(@Body() data: any, @Req() req: any) {
        return this.service.create(data, req.user?.id || "system");
    }

    @Patch(":id/approve")
    @Permissions("disbursements", "edit")
    approve(@Param("id") id: string, @Req() req: any) {
        return this.service.approve(id, req.user?.id || "system");
    }

    @Patch(":id/reject")
    @Permissions("disbursements", "edit")
    reject(@Param("id") id: string, @Req() req: any) {
        return this.service.reject(id, req.user?.id || "system");
    }
}

@Module({
    providers: [DisbursementsService],
    controllers: [DisbursementsController],
})
export class DisbursementsModule { }
