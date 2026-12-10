import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import gql from 'graphql-tag';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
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

export type FindCustomerQueryVariables = Exact<{
  by: LookupCustomerInput;
}>;


export type FindCustomerQuery = { customer: { id: string, email: string, name: string } | null };

export type ChargeCustomerMutationVariables = Exact<{
  customer: LookupCustomerInput;
  method: PaymentMethodInput;
  amountCents: number;
  currency?: Currency | null | undefined;
}>;


export type ChargeCustomerMutation = { chargeCustomer: { id: string, amountCents: number, currency: Currency, settledAt: string } };


export const FindCustomerDocument = gql`
    query FindCustomer($by: LookupCustomerInput!) {
  customer(by: $by) {
    id
    email
    name
  }
}
    `;
export const ChargeCustomerDocument = gql`
    mutation ChargeCustomer($customer: LookupCustomerInput!, $method: PaymentMethodInput!, $amountCents: Int!, $currency: Currency = USD) {
  chargeCustomer(
    customer: $customer
    method: $method
    amountCents: $amountCents
    currency: $currency
  ) {
    id
    amountCents
    currency
    settledAt
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    FindCustomer(variables: FindCustomerQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<FindCustomerQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<FindCustomerQuery>({ document: FindCustomerDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'FindCustomer', 'query', variables);
    },
    ChargeCustomer(variables: ChargeCustomerMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ChargeCustomerMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<ChargeCustomerMutation>({ document: ChargeCustomerDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ChargeCustomer', 'mutation', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;