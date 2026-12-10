import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type ProductCardFragment = { id: string, sku: string, name: string, inStock: boolean, price: { amountCents: number, currency: string } };

export type GetProductQueryVariables = Exact<{
  sku: string;
}>;


export type GetProductQuery = { product: { id: string, sku: string, name: string, inStock: boolean, shippingEstimate: { amountCents: number, currency: string }, price: { amountCents: number, currency: string } } | null };

export type ListWarehousesQueryVariables = Exact<{ [key: string]: never; }>;


export type ListWarehousesQuery = { warehouses: Array<{ code: string, region: string }> };

export const ProductCardFragmentDoc = `
    fragment ProductCard on Product {
  id
  sku
  name
  inStock
  price {
    amountCents
    currency
  }
}
    `;
export const GetProductDocument = `
    query GetProduct($sku: String!) {
  product(sku: $sku) {
    ...ProductCard
    shippingEstimate {
      amountCents
      currency
    }
  }
}
    fragment ProductCard on Product {
  id
  sku
  name
  inStock
  price {
    amountCents
    currency
  }
}`;
export const ListWarehousesDocument = `
    query ListWarehouses {
  warehouses {
    code
    region
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    GetProduct(variables: GetProductQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: GetProductQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<GetProductQuery>(GetProductDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'GetProduct', 'query', variables);
    },
    ListWarehouses(variables?: ListWarehousesQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: ListWarehousesQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<ListWarehousesQuery>(ListWarehousesDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'ListWarehouses', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;