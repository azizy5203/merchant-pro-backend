export declare class CreateInvoiceLineDto {
    productId: string;
    qty: number;
    unitPrice: number;
    profitPerUnit?: number;
    lineTotal?: number;
}
export declare class CreateInvoiceDto {
    clientId: string;
    warehouseId: string;
    invoiceNumber: string;
    date?: string;
    subtotal: number;
    discountAmount?: number;
    discountType?: string;
    discountValue?: number;
    grandTotal?: number;
    paidAmount?: number;
    remaining?: number;
    status?: string;
    notes?: string;
    lines: CreateInvoiceLineDto[];
}
