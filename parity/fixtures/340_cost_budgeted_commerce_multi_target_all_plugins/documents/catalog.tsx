import { graphql } from '../gql';
export const ProdFrag = graphql(/* GraphQL */ `fragment ProdCard on Product { id sku name price currency }`);
export const ListProds = graphql(/* GraphQL */ `
  query ListCostProducts($first: Int = 10) {
    products(first: $first) {
      totalCount
      pageInfo { hasNextPage endCursor }
      edges { cursor node { ...ProdCard reviews(limit: 5) { id rating createdAt } } }
    }
  }
`);
