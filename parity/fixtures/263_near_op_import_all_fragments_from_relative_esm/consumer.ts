import type { GetProductDetailQuery } from './catalog/__generated__/product-detail.ops.js';

export const getPrice = (q: GetProductDetailQuery) => q.product?.priceCents ?? 0;
