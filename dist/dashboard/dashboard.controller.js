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
exports.DashboardController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permission_guard_1 = require("../auth/permission.guard");
const dashboard_service_1 = require("./dashboard.service");
let DashboardController = class DashboardController {
    constructor(service) {
        this.service = service;
    }
    getKPI() {
        return this.service.getKPI();
    }
    getSalesChart() {
        return this.service.getSalesChart();
    }
    getTopProducts() {
        return this.service.getTopProducts();
    }
    getLowStock() {
        return this.service.getLowStock();
    }
    getRecentSales() {
        return this.service.getRecentSales();
    }
    getPendingInvoices() {
        return this.service.getPendingInvoices();
    }
    getTopClients() {
        return this.service.getTopClients();
    }
};
exports.DashboardController = DashboardController;
__decorate([
    (0, common_1.Get)('kpi'),
    (0, permission_guard_1.Permissions)('dashboard', 'view'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DashboardController.prototype, "getKPI", null);
__decorate([
    (0, common_1.Get)('sales-chart'),
    (0, permission_guard_1.Permissions)('dashboard', 'view'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DashboardController.prototype, "getSalesChart", null);
__decorate([
    (0, common_1.Get)('top-products'),
    (0, permission_guard_1.Permissions)('dashboard', 'view'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DashboardController.prototype, "getTopProducts", null);
__decorate([
    (0, common_1.Get)('low-stock'),
    (0, permission_guard_1.Permissions)('dashboard', 'view'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DashboardController.prototype, "getLowStock", null);
__decorate([
    (0, common_1.Get)('recent-sales'),
    (0, permission_guard_1.Permissions)('dashboard', 'view'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DashboardController.prototype, "getRecentSales", null);
__decorate([
    (0, common_1.Get)('pending-invoices'),
    (0, permission_guard_1.Permissions)('dashboard', 'view'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DashboardController.prototype, "getPendingInvoices", null);
__decorate([
    (0, common_1.Get)('top-clients'),
    (0, permission_guard_1.Permissions)('dashboard', 'view'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DashboardController.prototype, "getTopClients", null);
exports.DashboardController = DashboardController = __decorate([
    (0, swagger_1.ApiTags)('Dashboard'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permission_guard_1.PermissionsGuard),
    (0, common_1.Controller)('dashboard'),
    __metadata("design:paramtypes", [dashboard_service_1.DashboardService])
], DashboardController);
//# sourceMappingURL=dashboard.controller.js.map