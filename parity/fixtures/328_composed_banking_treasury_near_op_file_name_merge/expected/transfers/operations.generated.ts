import type * as Types from '../types';

import gql from 'graphql-tag';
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

export type SendWireMutationVariables = Exact<{
  sourceIban: string | number;
  target: Types.TransferTargetInput;
  amount: string;
}>;


export type SendWireMutation = { initiateWire: { reference: string, amount: string, currency: Types.Currency, executedAt: string } };


export const SendWire = gql`
    mutation SendWire($sourceIban: ID!, $target: TransferTargetInput!, $amount: Decimal!) {
  initiateWire(sourceIban: $sourceIban, target: $target, amount: $amount) {
    reference
    amount
    currency
    executedAt
  }
}
    `;
export const namedOperations = {
  Mutation: {
    SendWire: 'SendWire'
  }
}