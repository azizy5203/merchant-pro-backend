export declare class CreateClientDto {
    name: string;
    companyName?: string;
    phone?: string;
    email?: string;
    address?: string;
    city?: string;
    clientType?: string;
    notes?: string;
    status?: boolean;
    balance?: number;
}
export declare class UpdateClientDto {
    name?: string;
    companyName?: string;
    phone?: string;
    email?: string;
    address?: string;
    city?: string;
    clientType?: string;
    notes?: string;
    status?: boolean;
    balance?: number;
}
export interface ClientImportRow {
    Name?: string;
    CompanyName?: string;
    Phone?: string;
    Email?: string;
    Address?: string;
    City?: string;
    ClientType?: string;
    Notes?: string;
    [key: string]: unknown;
}
