/* eslint-disable */
import type { DocumentTypeDecoration } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type OrderStatus =
  | 'PAID'
  | 'PENDING'
  | 'SHIPPED';

export type Role =
  | 'ADMIN'
  | 'GUEST'
  | 'MEMBER';

export type OrderSummaryFragment = { id: string, status: OrderStatus, totalCents: number } & { ' $fragmentName'?: 'OrderSummaryFragment' };

export type FetchOrderQueryVariables = Exact<{
  id: string | number;
}>;


export type FetchOrderQuery = { order: (
    { buyer: { id: string, name: string, role: Role } }
    & { ' $fragmentRefs'?: { 'OrderSummaryFragment': OrderSummaryFragment } }
  ) | null };

export class TypedDocumentString<TResult, TVariables>
  extends String
  implements DocumentTypeDecoration<TResult, TVariables>
{
  __apiType?: NonNullable<DocumentTypeDecoration<TResult, TVariables>['__apiType']>;
  private value: string;
  public __meta__?: Record<string, any> | undefined;

  constructor(value: string, __meta__?: Record<string, any> | undefined) {
    super(value);
    this.value = value;
    this.__meta__ = __meta__;
  }

  override toString(): string & DocumentTypeDecoration<TResult, TVariables> {
    return this.value;
  }
}
export const OrderSummaryFragmentDoc = new TypedDocumentString(`
    fragment OrderSummary on Order {
  id
  status
  totalCents
}
    `, {"fragmentName":"OrderSummary"}) as unknown as TypedDocumentString<OrderSummaryFragment, unknown>;
export const FetchOrderDocument = new TypedDocumentString(`
    query FetchOrder($id: ID!) {
  order(id: $id) {
    ...OrderSummary
    buyer {
      id
      name
      role
    }
  }
}
    fragment OrderSummary on Order {
  id
  status
  totalCents
}`, {"hash":"sha256:fff9d8e0754e3f5c4fac30b99183996af37c761b4074813e5929f4de512b1086"}) as unknown as TypedDocumentString<FetchOrderQuery, FetchOrderQueryVariables>;