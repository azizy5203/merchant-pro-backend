export declare class CreateSupplierDto {
    name: string;
    companyName?: string;
    phone?: string;
    email?: string;
    address?: string;
    city?: string;
    notes?: string;
    status?: boolean;
    balance?: number;
}
export declare class UpdateSupplierDto {
    name?: string;
    companyName?: string;
    phone?: string;
    email?: string;
    address?: string;
    city?: string;
    notes?: string;
    status?: boolean;
    balance?: number;
}
export interface SupplierImportRow {
    Name?: string;
    CompanyName?: string;
    Phone?: string;
    Email?: string;
    Address?: string;
    City?: string;
    Notes?: string;
    [key: string]: unknown;
}
