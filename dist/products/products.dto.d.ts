export declare class CreateProductStockDto {
    warehouseId: string;
    quantity: number;
}
export declare class CreateProductDto {
    nameEn: string;
    nameAr: string;
    sku?: string;
    categoryId?: string;
    supplierId?: string;
    unitId: string;
    costPrice?: number;
    profitType?: string;
    profitValue?: number;
    sellingPrice?: number;
    status?: boolean;
    stocks?: CreateProductStockDto[];
}
export declare class UpdateProductDto {
    nameEn?: string;
    nameAr?: string;
    sku?: string;
    categoryId?: string;
    supplierId?: string;
    unitId?: string;
    costPrice?: number;
    profitType?: string;
    profitValue?: number;
    sellingPrice?: number;
    status?: boolean;
    stocks?: CreateProductStockDto[];
}
export interface ProductImportRow {
    NameEN?: string;
    NameAR?: string;
    SKU?: string;
    CostPrice?: string | number;
    ProfitValue?: string | number;
    SellingPrice?: string | number;
    UnitId?: string;
    CategoryId?: string;
    SupplierId?: string;
    [key: string]: unknown;
}
