export declare class CreatePurchaseLineDto {
    productId: string;
    qty: number;
    unitCost: number;
}
export declare class CreatePurchaseDto {
    supplierId: string;
    warehouseId: string;
    invoiceNumber: string;
    date?: string;
    grandTotal?: number;
    paidAmount?: number;
    remaining?: number;
    status?: string;
    notes?: string;
    lines: CreatePurchaseLineDto[];
}
