import { type GraphQLClient, type RequestOptions } from 'graphql-request';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type ProductTileFragment = { sku: string, title: string, listPrice: number, discountedPrice: number };

export type CatalogDetailQueryVariables = Exact<{
  sku: string;
}>;


export type CatalogDetailQuery = { product: { sku: string, title: string, listPrice: number, discountedPrice: number } | null };

export type FeedReviewsQueryVariables = Exact<{
  limit?: number | null | undefined;
}>;


export type FeedReviewsQuery = { recentReviews: Array<{ id: string, rating: number, body: string, product: { sku: string, title: string, listPrice: number, discountedPrice: number } }> };

export const ProductTileFragmentDoc = `
    fragment ProductTile on Product {
  sku
  title
  listPrice
  discountedPrice
}
    `;
export const CatalogDetailDocument = `
    query CatalogDetail($sku: String!) {
  product(sku: $sku) {
    ...ProductTile
  }
}
    fragment ProductTile on Product {
  sku
  title
  listPrice
  discountedPrice
}`;
export const FeedReviewsDocument = `
    query FeedReviews($limit: Int) {
  recentReviews(limit: $limit) {
    id
    rating
    body
    product {
      ...ProductTile
    }
  }
}
    fragment ProductTile on Product {
  sku
  title
  listPrice
  discountedPrice
}`;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    CatalogDetail(variables: CatalogDetailQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CatalogDetailQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<CatalogDetailQuery>({ document: CatalogDetailDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CatalogDetail', 'query', variables);
    },
    FeedReviews(variables?: FeedReviewsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<FeedReviewsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<FeedReviewsQuery>({ document: FeedReviewsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'FeedReviews', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;