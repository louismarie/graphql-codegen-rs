import { graphql } from '../gql';
export const ProductSummaryFrag = graphql(/* GraphQL */ `
  fragment ProductSummary on Product {
    id
    sku
    name
    price
    currency
  }
`);
export const ListProductsQuery = graphql(/* GraphQL */ `
  query ListCatalogProducts($first: Int, $filter: CatalogFilterInput) {
    products(first: $first, filter: $filter) {
      totalCount
      pageInfo { hasNextPage endCursor }
      edges {
        cursor
        node {
          ...ProductSummary
          reviews(limit: 5) { id rating body createdAt }
        }
      }
    }
  }
`);
