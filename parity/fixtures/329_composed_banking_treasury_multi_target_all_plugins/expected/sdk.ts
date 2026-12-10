import type { ExecutionResult } from 'graphql';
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
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    TreasuryOverview(variables: TreasuryOverviewQueryVariables, options?: C): Promise<ExecutionResult<TreasuryOverviewQuery, E>> {
      return requester<TreasuryOverviewQuery, TreasuryOverviewQueryVariables>(TreasuryOverviewDocument, variables, options) as Promise<ExecutionResult<TreasuryOverviewQuery, E>>;
    },
    ExecuteWire(variables: ExecuteWireMutationVariables, options?: C): Promise<ExecutionResult<ExecuteWireMutation, E>> {
      return requester<ExecuteWireMutation, ExecuteWireMutationVariables>(ExecuteWireDocument, variables, options) as Promise<ExecutionResult<ExecuteWireMutation, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;