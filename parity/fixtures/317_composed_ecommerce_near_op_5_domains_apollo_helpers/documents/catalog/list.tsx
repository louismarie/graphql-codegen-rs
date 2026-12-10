import gql from 'graphql-tag';
export const CatalogQuery = gql`
  query LoadCatalogItem($sku: String!) {
    product(sku: $sku) {
      ...SharedProductFields
      category
    }
  }
`;
