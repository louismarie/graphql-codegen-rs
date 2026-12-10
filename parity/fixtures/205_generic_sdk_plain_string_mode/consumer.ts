import { getSdk, type Requester } from './sdk';

export async function fetchAll(requester: Requester) {
  const sdk = getSdk(requester);
  const one = await sdk.ProductBySku({ sku: 'SKU-1' });
  const all = await sdk.FullCatalog();
  return { one, all };
}
