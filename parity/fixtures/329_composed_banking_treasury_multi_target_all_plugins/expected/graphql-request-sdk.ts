import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Currency =
  | 'EUR'
  | 'GBP'
  | 'USD';

export type TransferTargetInput =
  {   bicAccount: string; iban?: never; }
  |  { bicAccount?: never;   iban: string | number; };

export type TreasuryOverviewQueryVariables = Exact<{
  id: string | number;
}>;


export type TreasuryOverviewQuery = { accountHolder: { id: string, legalName: string, dailyWireLimitUsd: number, accounts: Array<{ iban: string, currency: Currency, balance: string, cards: Array<{ id: string, last4: string, frozen: boolean }> }> } | null };

export type ExecuteWireMutationVariables = Exact<{
  src: string | number;
  target: TransferTargetInput;
  amt: string;
}>;


export type ExecuteWireMutation = { initiateWire: { reference: string, amount: string, currency: Currency } };


export const TreasuryOverviewDocument = `
    query TreasuryOverview($id: ID!) {
  accountHolder(id: $id) {
    id
    legalName
    dailyWireLimitUsd
    accounts {
      iban
      currency
      balance
      cards {
        id
        last4
        frozen
      }
    }
  }
}
    `;
export const ExecuteWireDocument = `
    mutation ExecuteWire($src: ID!, $target: TransferTargetInput!, $amt: Decimal!) {
  initiateWire(sourceIban: $src, target: $target, amount: $amt) {
    reference
    amount
    currency
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    TreasuryOverview(variables: TreasuryOverviewQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: TreasuryOverviewQuery; errors?: GraphQLError[]; extensions?: any; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<TreasuryOverviewQuery>(TreasuryOverviewDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'TreasuryOverview', 'query', variables);
    },
    ExecuteWire(variables: ExecuteWireMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: ExecuteWireMutation; errors?: GraphQLError[]; extensions?: any; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<ExecuteWireMutation>(ExecuteWireDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'ExecuteWire', 'mutation', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;