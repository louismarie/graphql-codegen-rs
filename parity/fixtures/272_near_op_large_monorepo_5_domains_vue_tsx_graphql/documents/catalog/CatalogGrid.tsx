import { gql } from 'graphql-tag';
export const LIST_CATALOG = gql`
  query ListCatalog {
    catalogList {
      ...CatalogItemCard
    }
  }
`;
