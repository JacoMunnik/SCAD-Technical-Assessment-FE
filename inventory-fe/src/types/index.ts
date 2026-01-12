export interface Product {
    code: string;
    description: string;
}

export interface Warehouse {
    code: string;
    name: string;
}

export interface Stock {
    productCode: string;
    warehouseCode: string;
    quantity: number;
}

export interface User {
    id: string;
    username: string;
    email: string;
    token: string;
}

export interface PageRequest {
    page: number;
    pageSize: number;
}

export interface PageResponse<T> {
    page: number;
    pageSize: number;
    total: number;
    items: T[];
}