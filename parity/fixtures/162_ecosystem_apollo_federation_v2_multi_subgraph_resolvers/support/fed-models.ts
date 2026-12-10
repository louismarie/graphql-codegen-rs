export interface SubgraphContext {
  requestId: string;
  tenantScope: string;
}

export interface UserEntity {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export interface ProductEntity {
  upc: string;
  sku: string;
  package: string;
  name: string;
  weight: number;
  priceCents: number;
}
