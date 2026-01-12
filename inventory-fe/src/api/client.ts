import axios from 'axios';

import type { PageRequest, PageResponse, Product, Stock, Warehouse } from '../types';

export interface CreateOrderRequest {
  productCode: string;
  sourceWarehouseCode: string;
  destinationWarehouseCode: string;
  quantity: number;
}

const apiBaseUrl = process.env.REACT_APP_API_BASE_URL || '/api';
const apiKey = process.env.REACT_APP_API_KEY;

const apiClient = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
    ...(apiKey ? { 'X-Api-Key': apiKey } : {}),
  },
});

apiClient.interceptors.request.use((config) => {
  if (apiKey) {
    config.headers = {
      ...(config.headers || {}),
      'X-Api-Key': apiKey,
    };
  }
  return config;
});

// Function to get all products
export const getProducts = async (): Promise<Product[]> => {
  const pageSize = 100;
  const items: Product[] = [];

  for (let page = 1; page <= 10000; page++) {
    const response = await getProductsPage({ page, pageSize });
    items.push(...response.items);
    if (items.length >= response.total) break;
    if (response.items.length === 0) break;
  }

  return items;
};

// Back-compat export used by pages
export const fetchProducts = getProducts;

export const normalizePageRequest = (request: PageRequest): PageRequest => {
  const page = Math.max(1, Math.trunc(request.page || 1));
  const pageSize = Math.min(100, Math.max(1, Math.trunc(request.pageSize || 10)));
  return { page, pageSize };
};

export const getProductsPage = async (request: PageRequest): Promise<PageResponse<Product>> => {
  const normalized = normalizePageRequest(request);
  const response = await apiClient.get<PageResponse<Product> | Product[]>('/products', {
    params: { page: normalized.page, pageSize: normalized.pageSize },
  });

  const data = response.data;
  if (Array.isArray(data)) {
    const start = (normalized.page - 1) * normalized.pageSize;
    const items = data.slice(start, start + normalized.pageSize);
    return { page: normalized.page, pageSize: normalized.pageSize, total: data.length, items };
  }

  return data;
};

// Function to create a new product
export const createProduct = async (product: Product): Promise<Product> => {
  const response = await apiClient.post<Product>('/products', product);
  return response.data;
};

// Function to get a single product by code
export const getProductByCode = async (code: string): Promise<Product | null> => {
  const normalizedCode = (code ?? '').trim();
  if (!normalizedCode) return null;

  // Some backends only expose GET /products (list) and do not implement GET /products/{code}.
  // Try the direct endpoint first, then fall back to list+filter for 404/405.
  try {
    const response = await apiClient.get<Product>(`/products/${encodeURIComponent(normalizedCode)}`);
    return response.data;
  } catch (err) {
    const status = axios.isAxiosError(err) ? err.response?.status : undefined;
    if (status === 404 || status === 405) {
      const pageSize = 100;
      for (let page = 1; page <= 10000; page++) {
        const response = await getProductsPage({ page, pageSize });
        const match = response.items.find((p) => p.code === normalizedCode);
        if (match) return match;
        if (page * pageSize >= response.total) break;
        if (response.items.length === 0) break;
      }
      return null;
    }
    throw err;
  }
};

// Back-compat export used by pages
export const getProductById = getProductByCode;

// Function to get all warehouses
export const getWarehouses = async (): Promise<Warehouse[]> => {
  const pageSize = 100;
  const items: Warehouse[] = [];

  for (let page = 1; page <= 10000; page++) {
    const response = await getWarehousesPage({ page, pageSize });
    items.push(...response.items);
    if (items.length >= response.total) break;
    if (response.items.length === 0) break;
  }

  return items;
};

export const getWarehousesPage = async (request: PageRequest): Promise<PageResponse<Warehouse>> => {
  const normalized = normalizePageRequest(request);
  const response = await apiClient.get<PageResponse<Warehouse> | Warehouse[]>('/warehouses', {
    params: { page: normalized.page, pageSize: normalized.pageSize },
  });

  const data = response.data;
  if (Array.isArray(data)) {
    const start = (normalized.page - 1) * normalized.pageSize;
    const items = data.slice(start, start + normalized.pageSize);
    return { page: normalized.page, pageSize: normalized.pageSize, total: data.length, items };
  }

  return data;
};

// Function to create a new warehouse
export const createWarehouse = async (warehouse: Warehouse): Promise<Warehouse> => {
  const response = await apiClient.post<Warehouse>('/warehouses', warehouse);
  return response.data;
};

// Function to add initial stock for a product in a warehouse
export const addStock = async (stock: Stock): Promise<Stock> => {
  const response = await apiClient.post<Stock>('/stock', stock);
  return response.data;
};

// Function to get stock levels for a specific product
export const getStockByProductCode = async (productCode: string): Promise<Stock[]> => {
  const response = await apiClient.get<Stock[]>(`/stock?productCode=${encodeURIComponent(productCode)}`);
  return response.data;
};

// Function to get stock levels for all products in a specific warehouse
export const getStockByWarehouseCode = async (warehouseCode: string): Promise<Stock[]> => {
  const response = await apiClient.get<Stock[]>(`/stock?warehouseCode=${encodeURIComponent(warehouseCode)}`);
  return response.data;
};

// Function to create an order for stock transfer
export const createOrder = async (order: CreateOrderRequest): Promise<unknown> => {
  const response = await apiClient.post('/orders', order);
  return response.data;
};