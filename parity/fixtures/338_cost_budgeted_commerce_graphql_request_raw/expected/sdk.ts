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

export type ProdCoreFragment = { id: string, sku: string, name: string, price: number, currency: CurrencyCode };

export type GetProductByIdQueryVariables = Exact<{
  id: string | number;
}>;


export type GetProductByIdQuery = { product: { id: string, sku: string, name: string, price: number, currency: CurrencyCode, reviews: Array<{ id: string, rating: number, body: string, createdAt: string }> } | null };

export type CreateQuickOrderMutationVariables = Exact<{
  productId: string | number;
  payment: CheckoutPaymentInput;
}>;


export type CreateQuickOrderMutation = { placeQuickOrder: { id: string, sku: string, name: string, price: number, currency: CurrencyCode } };

export const ProdCoreFragmentDoc = `
    fragment ProdCore on Product {
  id
  sku
  name
  price
  currency
}
    `;
export const GetProductByIdDocument = `
    query GetProductById($id: ID!) {
  product(id: $id) {
    ...ProdCore
    reviews(limit: 5) {
      id
      rating
      body
      createdAt
    }
  }
}
    fragment ProdCore on Product {
  id
  sku
  name
  price
  currency
}`;
export const CreateQuickOrderDocument = `
    mutation CreateQuickOrder($productId: ID!, $payment: CheckoutPaymentInput!) {
  placeQuickOrder(productId: $productId, payment: $payment) {
    ...ProdCore
  }
}
    fragment ProdCore on Product {
  id
  sku
  name
  price
  currency
}`;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    GetProductById(variables: GetProductByIdQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: GetProductByIdQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<GetProductByIdQuery>(GetProductByIdDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'GetProductById', 'query', variables);
    },
    CreateQuickOrder(variables: CreateQuickOrderMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: CreateQuickOrderMutation; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<CreateQuickOrderMutation>(CreateQuickOrderDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'CreateQuickOrder', 'mutation', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;