import { gql } from '@apollo/client';
export const CcFragProdCardDoc = /*#__PURE__*/ gql`
    fragment ProdCard on Product {
  id
  sku
  name
  price
  currency
}
    `;
export const CcSearchCostCatalogDoc = /*#__PURE__*/ gql`
    query SearchCostCatalog($term: String!) {
  searchCatalog(term: $term, limit: 8) {
    __typename
    ... on Product {
      ...ProdCard
    }
    ... on BundleHit {
      id
      bundleCode
      discountPct
    }
    ... on DeepAnalyticsHit {
      id
      cohort
    }
  }
}
    ${CcFragProdCardDoc}`;
export const CcListCostProductsDoc = /*#__PURE__*/ gql`
    query ListCostProducts($first: Int = 10) {
  products(first: $first) {
    totalCount
    pageInfo {
      hasNextPage
      endCursor
    }
    edges {
      cursor
      node {
        ...ProdCard
        reviews(limit: 5) {
          id
          rating
          createdAt
        }
      }
    }
  }
}
    ${CcFragProdCardDoc}`;
export const CcPlaceCostOrderDoc = /*#__PURE__*/ gql`
    mutation PlaceCostOrder($productId: ID!, $payment: CheckoutPaymentInput!) {
  placeQuickOrder(productId: $productId, payment: $payment) {
    ...ProdCard
  }
}
    ${CcFragProdCardDoc}`;
export const CcWatchCostPriceDoc = /*#__PURE__*/ gql`
    subscription WatchCostPrice($sku: String!) {
  productPriceChanged(sku: $sku) {
    id
    sku
    price
  }
}
    `;