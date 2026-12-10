import type * as GqlTypes from '../../types.js';

/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type ProductSkuFragment = { id: string, sku: string };
