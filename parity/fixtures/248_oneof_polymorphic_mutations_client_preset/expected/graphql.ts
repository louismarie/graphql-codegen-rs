/* eslint-disable */
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type BankTransferInput = {
  bic: string;
  iban: string;
};

export type CardPaymentInput = {
  cvv: string;
  token: string;
};

export type Currency =
  | 'EUR'
  | 'GBP'
  | 'USD';

export type LookupCustomerInput =
  {   email: string; externalRef?: never; id?: never; }
  |  { email?: never;   externalRef: string; id?: never; }
  |  { email?: never; externalRef?: never;   id: string | number; };

export type PaymentMethodInput =
  {   bankTransfer: BankTransferInput; card?: never; wallet?: never; }
  |  { bankTransfer?: never;   card: CardPaymentInput; wallet?: never; }
  |  { bankTransfer?: never; card?: never;   wallet: WalletPaymentInput; };

export type WalletPaymentInput = {
  accountHandle: string;
  provider: string;
};

export type ChargeCustomerVueMutationVariables = Exact<{
  customer: LookupCustomerInput;
  method: PaymentMethodInput;
  amountCents: number;
  currency?: Currency | null | undefined;
}>;


export type ChargeCustomerVueMutation = { chargeCustomer: { id: string, amountCents: number, currency: Currency, settledAt: string } };

export type FindCustomerTsQueryVariables = Exact<{
  by: LookupCustomerInput;
}>;


export type FindCustomerTsQuery = { customer: { id: string, email: string, name: string } | null };


export const ChargeCustomerVueDocument = {"__meta__":{"hash":"sha256:bf4a24e5b09619e2a149d28f5fd00664684c5b33ee3af4d6816f02a4d18a89e2"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ChargeCustomerVue"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"customer"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"LookupCustomerInput"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"method"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PaymentMethodInput"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"amountCents"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"currency"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Currency"}},"defaultValue":{"kind":"EnumValue","value":"USD"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"chargeCustomer"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"customer"},"value":{"kind":"Variable","name":{"kind":"Name","value":"customer"}}},{"kind":"Argument","name":{"kind":"Name","value":"method"},"value":{"kind":"Variable","name":{"kind":"Name","value":"method"}}},{"kind":"Argument","name":{"kind":"Name","value":"amountCents"},"value":{"kind":"Variable","name":{"kind":"Name","value":"amountCents"}}},{"kind":"Argument","name":{"kind":"Name","value":"currency"},"value":{"kind":"Variable","name":{"kind":"Name","value":"currency"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"amountCents"}},{"kind":"Field","name":{"kind":"Name","value":"currency"}},{"kind":"Field","name":{"kind":"Name","value":"settledAt"}}]}}]}}]} as unknown as DocumentNode<ChargeCustomerVueMutation, ChargeCustomerVueMutationVariables>;
export const FindCustomerTsDocument = {"__meta__":{"hash":"sha256:f21cee2631f72eaccef89ce770ebdf7f5009e2a5d7d37f5881cf4fde794ab756"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"FindCustomerTs"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"by"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"LookupCustomerInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"customer"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"by"},"value":{"kind":"Variable","name":{"kind":"Name","value":"by"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]} as unknown as DocumentNode<FindCustomerTsQuery, FindCustomerTsQueryVariables>;