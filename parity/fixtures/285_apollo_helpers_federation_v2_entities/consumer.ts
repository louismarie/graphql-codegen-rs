import type { TypedTypePolicies } from './apollo-helpers';

export const federatedPolicies: TypedTypePolicies = {
  Money: { keyFields: false },
  StockItem: { keyFields: ['sku'] },
  Warehouse: { keyFields: ['code', 'region'] },
};
