import type { ExecutionResult } from 'graphql';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type CheckoutPaymentInput =
  {   bankAccountId: string | number; cardToken?: never; giftCardCode?: never; }
  |  { bankAccountId?: never;   cardToken: string; giftCardCode?: never; }
  |  { bankAccountId?: never; cardToken?: never;   giftCardCode: string; };

export type CurrencyCode =
  | 'EUR'
  | 'GBP'
  | 'JPY'
  | 'USD';

export type SearchCostCatalogQueryVariables = Exact<{
  term: string;
}>;


export type SearchCostCatalogQuery = { searchCatalog: Array<
    | { __typename: 'BundleHit', id: string, bundleCode: string, discountPct: number }
    | { __typename: 'DeepAnalyticsHit', id: string, cohort: string }
    | { __typename: 'Product', id: string, sku: string, name: string, price: number, currency: CurrencyCode }
  > };

export type ProdCardFragment = { id: string, sku: string, name: string, price: number, currency: CurrencyCode };

export type ListCostProductsQueryVariables = Exact<{
  first?: number | null | undefined;
}>;


export type ListCostProductsQuery = { products: { totalCount: number, pageInfo: { hasNextPage: boolean, endCursor: string | null }, edges: Array<{ cursor: string, node: { id: string, sku: string, name: string, price: number, currency: CurrencyCode, reviews: Array<{ id: string, rating: number, createdAt: Date }> } }> } };

export type PlaceCostOrderMutationVariables = Exact<{
  productId: string | number;
  payment: CheckoutPaymentInput;
}>;


export type PlaceCostOrderMutation = { placeQuickOrder: { id: string, sku: string, name: string, price: number, currency: CurrencyCode } };

export type WatchCostPriceSubscriptionVariables = Exact<{
  sku: string;
}>;


export type WatchCostPriceSubscription = { productPriceChanged: { id: string, sku: string, price: number } };

export const ProdCardFragmentDoc = `
    fragment ProdCard on Product {
  id
  sku
  name
  price
  currency
}
    `;
export const SearchCostCatalogDocument = `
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
    fragment ProdCard on Product {
  id
  sku
  name
  price
  currency
}`;
export const ListCostProductsDocument = `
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
    fragment ProdCard on Product {
  id
  sku
  name
  price
  currency
}`;
export const PlaceCostOrderDocument = `
    mutation PlaceCostOrder($productId: ID!, $payment: CheckoutPaymentInput!) {
  placeQuickOrder(productId: $productId, payment: $payment) {
    ...ProdCard
  }
}
    fragment ProdCard on Product {
  id
  sku
  name
  price
  currency
}`;
export const WatchCostPriceDocument = `
    subscription WatchCostPrice($sku: String!) {
  productPriceChanged(sku: $sku) {
    id
    sku
    price
  }
}
    `;
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    SearchCostCatalog(variables: SearchCostCatalogQueryVariables, options?: C): Promise<ExecutionResult<SearchCostCatalogQuery, E>> {
      return requester<SearchCostCatalogQuery, SearchCostCatalogQueryVariables>(SearchCostCatalogDocument, variables, options) as Promise<ExecutionResult<SearchCostCatalogQuery, E>>;
    },
    ListCostProducts(variables?: ListCostProductsQueryVariables, options?: C): Promise<ExecutionResult<ListCostProductsQuery, E>> {
      return requester<ListCostProductsQuery, ListCostProductsQueryVariables>(ListCostProductsDocument, variables, options) as Promise<ExecutionResult<ListCostProductsQuery, E>>;
    },
    PlaceCostOrder(variables: PlaceCostOrderMutationVariables, options?: C): Promise<ExecutionResult<PlaceCostOrderMutation, E>> {
      return requester<PlaceCostOrderMutation, PlaceCostOrderMutationVariables>(PlaceCostOrderDocument, variables, options) as Promise<ExecutionResult<PlaceCostOrderMutation, E>>;
    },
    WatchCostPrice(variables: WatchCostPriceSubscriptionVariables, options?: C): AsyncIterable<ExecutionResult<WatchCostPriceSubscription, E>> {
      return requester<WatchCostPriceSubscription, WatchCostPriceSubscriptionVariables>(WatchCostPriceDocument, variables, options) as AsyncIterable<ExecutionResult<WatchCostPriceSubscription, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;