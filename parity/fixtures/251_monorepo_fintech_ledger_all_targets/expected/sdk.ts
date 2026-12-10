/* Fintech Ledger Monorepo */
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
export type Requester<C = {}> = <R, V>(doc: string, vars?: V, options?: C) => Promise<R> | AsyncIterable<R>
export function getSdk<C>(requester: Requester<C>) {
  return {
    GetLedger(variables: GetLedgerQueryVariables, options?: C): Promise<GetLedgerQuery> {
      return requester<GetLedgerQuery, GetLedgerQueryVariables>(GetLedgerDocument, variables, options) as Promise<GetLedgerQuery>;
    },
    PostLedgerTransfer(variables: PostLedgerTransferMutationVariables, options?: C): Promise<PostLedgerTransferMutation> {
      return requester<PostLedgerTransferMutation, PostLedgerTransferMutationVariables>(PostLedgerTransferDocument, variables, options) as Promise<PostLedgerTransferMutation>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;