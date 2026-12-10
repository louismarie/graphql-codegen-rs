import { graphql } from '../gql';

export const ProductCardFragment = graphql(/* GraphQL */ `
  fragment ProductCard on Product {
    sku
    title
    listPrice
    shippingFee
    inStock
    averageRating
  }
`);

export const GetProductPage = graphql(/* GraphQL */ `
  query GetProductPage($sku: String!) {
    product(sku: $sku) {
      ...ProductCard
      warehouse { code region }
      reviews { id rating body author { id displayName } }
    }
  }
`);
