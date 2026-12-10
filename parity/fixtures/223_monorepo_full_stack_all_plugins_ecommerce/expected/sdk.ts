/* eslint-disable */
import { ExecutionResult } from 'graphql';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type CheckoutInput = {
  couponCode?: string | null | undefined;
  skus: Array<string>;
};

export type OrderStatus =
  | 'DELIVERED'
  | 'PAID'
  | 'PENDING'
  | 'SHIPPED';

export type ProductCardFragment = { id: string, sku: string, title: string, priceCents: number };

export type SearchShopQueryVariables = Exact<{
  query: string;
}>;


export type SearchShopQuery = { search: Array<
    | { __typename: 'Order', id: string, status: OrderStatus, placedAt: string }
    | { __typename: 'Product', id: string, sku: string, title: string, priceCents: number }
  > };

export type CheckoutCartMutationVariables = Exact<{
  input: CheckoutInput;
}>;


export type CheckoutCartMutation = { checkout: { id: string, status: OrderStatus, placedAt: string, items: Array<{ id: string, sku: string, title: string, priceCents: number }> } };

export const ProductCardFragmentDoc = `
    fragment ProductCard on Product {
  id
  sku
  title
  priceCents
}
    `;
export const SearchShopDocument = `
    query SearchShop($query: String!) {
  search(query: $query) {
    __typename
    ... on Product {
      ...ProductCard
    }
    ... on Order {
      id
      status
      placedAt
    }
  }
}
    fragment ProductCard on Product {
  id
  sku
  title
  priceCents
}`;
export const CheckoutCartDocument = `
    mutation CheckoutCart($input: CheckoutInput!) {
  checkout(input: $input) {
    id
    status
    placedAt
    items {
      ...ProductCard
    }
  }
}
    fragment ProductCard on Product {
  id
  sku
  title
  priceCents
}`;
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    SearchShop(variables: SearchShopQueryVariables, options?: C): Promise<ExecutionResult<SearchShopQuery, E>> {
      return requester<SearchShopQuery, SearchShopQueryVariables>(SearchShopDocument, variables, options) as Promise<ExecutionResult<SearchShopQuery, E>>;
    },
    CheckoutCart(variables: CheckoutCartMutationVariables, options?: C): Promise<ExecutionResult<CheckoutCartMutation, E>> {
      return requester<CheckoutCartMutation, CheckoutCartMutationVariables>(CheckoutCartDocument, variables, options) as Promise<ExecutionResult<CheckoutCartMutation, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;