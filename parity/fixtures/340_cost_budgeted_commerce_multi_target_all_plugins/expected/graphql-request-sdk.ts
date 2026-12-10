import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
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

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    SearchCostCatalog(variables: SearchCostCatalogQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: SearchCostCatalogQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<SearchCostCatalogQuery>(SearchCostCatalogDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'SearchCostCatalog', 'query', variables);
    },
    ListCostProducts(variables?: ListCostProductsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: ListCostProductsQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<ListCostProductsQuery>(ListCostProductsDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'ListCostProducts', 'query', variables);
    },
    PlaceCostOrder(variables: PlaceCostOrderMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: PlaceCostOrderMutation; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<PlaceCostOrderMutation>(PlaceCostOrderDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'PlaceCostOrder', 'mutation', variables);
    },
    WatchCostPrice(variables: WatchCostPriceSubscriptionVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: WatchCostPriceSubscription; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<WatchCostPriceSubscription>(WatchCostPriceDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'WatchCostPrice', 'subscription', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;