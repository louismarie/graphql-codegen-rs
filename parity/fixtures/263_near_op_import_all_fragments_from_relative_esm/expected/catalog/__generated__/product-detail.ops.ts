import type * as GqlTypes from '../../types.js';

import type { ProductSkuFragment, ProductPricingFragment } from '../../shared/all-fragments.js';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type GetProductDetailQueryVariables = Exact<{
  id: string | number;
}>;


export type GetProductDetailQuery = { product: (
    ProductSkuFragment
    & ProductPricingFragment
  ) | null };
