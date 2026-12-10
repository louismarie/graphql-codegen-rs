export interface ProductRecord {
  id: string;
  sku: string;
  name: string;
  weightGrams: number;
  internalCostCents: number;
  createdAt: Date;
}
export interface WarehouseRecord {
  code: string;
  region: string;
  internalAuditCode?: string | null;
}
