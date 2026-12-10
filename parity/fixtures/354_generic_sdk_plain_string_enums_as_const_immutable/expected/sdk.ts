import type { ExecutionResult } from 'graphql';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type CheckoutPaymentInput =
  {   readonly bankAccountId: string | number; readonly cardToken?: never; readonly giftCardCode?: never; }
  |  { readonly bankAccountId?: never;   readonly cardToken: string; readonly giftCardCode?: never; }
  |  { readonly bankAccountId?: never; readonly cardToken?: never;   readonly giftCardCode: string; };

export type CurrencyCode =
  | 'EUR'
  | 'GBP'
  | 'JPY'
  | 'USD';

export type FetchProductImmutableQueryVariables = Exact<{
  id: string | number;
}>;


export type FetchProductImmutableQuery = { readonly product: { readonly id: string, readonly sku: string, readonly name: string, readonly price: number, readonly currency: CurrencyCode, readonly reviews: ReadonlyArray<{ readonly id: string, readonly rating: number, readonly body: string, readonly createdAt: string }> } | null };

export type OrderProductImmutableMutationVariables = Exact<{
  productId: string | number;
  payment: CheckoutPaymentInput;
}>;


export type OrderProductImmutableMutation = { readonly placeQuickOrder: { readonly id: string, readonly sku: string, readonly price: number } };


export const FetchProductImmutableDocument = `
    query FetchProductImmutable($id: ID!) {
  product(id: $id) {
    id
    sku
    name
    price
    currency
    reviews(limit: 5) {
      id
      rating
      body
      createdAt
    }
  }
}
    `;
export const OrderProductImmutableDocument = `
    mutation OrderProductImmutable($productId: ID!, $payment: CheckoutPaymentInput!) {
  placeQuickOrder(productId: $productId, payment: $payment) {
    id
    sku
    price
  }
}
    `;
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    FetchProductImmutable(variables: FetchProductImmutableQueryVariables, options?: C): Promise<ExecutionResult<FetchProductImmutableQuery, E>> {
      return requester<FetchProductImmutableQuery, FetchProductImmutableQueryVariables>(FetchProductImmutableDocument, variables, options) as Promise<ExecutionResult<FetchProductImmutableQuery, E>>;
    },
    OrderProductImmutable(variables: OrderProductImmutableMutationVariables, options?: C): Promise<ExecutionResult<OrderProductImmutableMutation, E>> {
      return requester<OrderProductImmutableMutation, OrderProductImmutableMutationVariables>(OrderProductImmutableDocument, variables, options) as Promise<ExecutionResult<OrderProductImmutableMutation, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;