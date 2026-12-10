import type { StrictTypedTypePolicies } from './apollo-helpers';

export const policies: StrictTypedTypePolicies = {
  Address: { keyFields: false },
  Bundle: { keyFields: ['sku'] },
  Customer: { keyFields: ['id'] },
  Merchandisable: { keyFields: ['sku'] },
  Product: { keyFields: ['sku'] },
  Review: { keyFields: ['id'] },
  Warehouse: { keyFields: ['code'] },
};
