import { graphql, unmaskFragment } from './index';
import type { ProductCardFragment } from './graphql';

export const op = graphql(`
  query GetProductPage($sku: String!) {
    product(sku: $sku) {
      ...ProductCard
      warehouse { code region }
      reviews { id rating body author { id displayName } }
    }
  }
`);
export type Card = ProductCardFragment;
export const helper = unmaskFragment;
