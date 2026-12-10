import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type ReserveStockInput = {
  quantity: number;
  sku: string;
};

export type ProductPricesFragment = { sku: string, title: string, listPrice: number, shippingFee: number, discountPercent: number };

export type SearchShopQueryVariables = Exact<{
  q: string;
  limit?: number | null | undefined;
}>;


export type SearchShopQuery = { searchCatalog: Array<
    | { __typename: 'Bundle', sku: string, title: string, items: Array<{ sku: string, title: string }> }
    | { __typename: 'Product', inStock: boolean, sku: string, title: string, listPrice: number, shippingFee: number, discountPercent: number }
  > };

export type HoldInventoryMutationVariables = Exact<{
  input: ReserveStockInput;
}>;


export type HoldInventoryMutation = { reserveStock: { sku: string, availableQty: number } };

export const ProductPricesFragmentDoc = `
    fragment ProductPrices on Product {
  sku
  title
  listPrice
  shippingFee
  discountPercent
}
    `;
export const SearchShopDocument = `
    query SearchShop($q: String!, $limit: Int = 10) {
  searchCatalog(query: $q, limit: $limit) {
    __typename
    ... on Product {
      ...ProductPrices
      inStock
    }
    ... on Bundle {
      sku
      title
      items {
        sku
        title
      }
    }
  }
}
    fragment ProductPrices on Product {
  sku
  title
  listPrice
  shippingFee
  discountPercent
}`;
export const HoldInventoryDocument = `
    mutation HoldInventory($input: ReserveStockInput!) {
  reserveStock(input: $input) {
    sku
    availableQty
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    SearchShop(variables: SearchShopQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: SearchShopQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<SearchShopQuery>(SearchShopDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'SearchShop', 'query', variables);
    },
    HoldInventory(variables: HoldInventoryMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: HoldInventoryMutation; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<HoldInventoryMutation>(HoldInventoryDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'HoldInventory', 'mutation', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;