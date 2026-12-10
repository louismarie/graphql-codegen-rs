/* Fintech Ledger Monorepo */
import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type LedgerSide =
  | 'CREDIT'
  | 'DEBIT';

export type PostTransferInput = {
  accountId: string | number;
  amount: string;
  memo?: string | null | undefined;
  side: LedgerSide;
};

export type GetLedgerQueryVariables = Exact<{
  accountId: string | number;
  limit?: number | null | undefined;
}>;


export type GetLedgerQuery = { ledger: Array<
    | { __typename: 'Fee', id: string, postedAt: string, amount: string, basisPoints: number }
    | { __typename: 'Transfer', id: string, postedAt: string, amount: string, side: LedgerSide, memo: string | null }
  > };

export type PostLedgerTransferMutationVariables = Exact<{
  input: PostTransferInput;
}>;


export type PostLedgerTransferMutation = { postTransfer: { id: string, amount: string, side: LedgerSide, postedAt: string } };

type LedgerItemRow_Fee_Fragment = { __typename: 'Fee', id: string, postedAt: string, amount: string, basisPoints: number };

type LedgerItemRow_Transfer_Fragment = { __typename: 'Transfer', id: string, postedAt: string, amount: string, side: LedgerSide, memo: string | null };

export type LedgerItemRowFragment =
  | LedgerItemRow_Fee_Fragment
  | LedgerItemRow_Transfer_Fragment
;

export const LedgerItemRowFragmentDoc = `
    fragment LedgerItemRow on LedgerItem {
  __typename
  ... on Transfer {
    id
    postedAt
    amount
    side
    memo
  }
  ... on Fee {
    id
    postedAt
    amount
    basisPoints
  }
}
    `;
export const GetLedgerDocument = `
    query GetLedger($accountId: ID!, $limit: Int = 50) {
  ledger(accountId: $accountId, limit: $limit) {
    ...LedgerItemRow
  }
}
    fragment LedgerItemRow on LedgerItem {
  __typename
  ... on Transfer {
    id
    postedAt
    amount
    side
    memo
  }
  ... on Fee {
    id
    postedAt
    amount
    basisPoints
  }
}`;
export const PostLedgerTransferDocument = `
    mutation PostLedgerTransfer($input: PostTransferInput!) {
  postTransfer(input: $input) {
    id
    amount
    side
    postedAt
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    GetLedger(variables: GetLedgerQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: GetLedgerQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<GetLedgerQuery>(GetLedgerDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'GetLedger', 'query', variables);
    },
    PostLedgerTransfer(variables: PostLedgerTransferMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: PostLedgerTransferMutation; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<PostLedgerTransferMutation>(PostLedgerTransferDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'PostLedgerTransfer', 'mutation', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;