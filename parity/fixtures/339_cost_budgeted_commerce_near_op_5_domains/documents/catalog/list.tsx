import { gql } from '@apollo/client';
export const LIST_Q = gql`
  query CatalogList($first: Int = 20) {
    products(first: $first) { totalCount edges { cursor node { ...SharedProd } } }
  }
`;
