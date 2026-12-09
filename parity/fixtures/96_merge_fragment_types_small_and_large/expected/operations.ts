/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type PairSummaryFragment = (
  { id: string, label: string }
  & { __typename: 'Alpha' | 'Beta' }
);

type EntitySummary_TXaGIj02OfRhnTppKsHj3kgHt8h36tWxjDuOe3GZi8_Fragment = (
  { id: string, label: string }
  & { __typename: 'Alpha' | 'Beta' | 'Delta' | 'Gamma' }
);

type EntitySummary_Epsilon_Fragment = (
  { epsilonCode: string, id: string, label: string }
  & { __typename: 'Epsilon' }
);

export type EntitySummaryFragment =
  | EntitySummary_TXaGIj02OfRhnTppKsHj3kgHt8h36tWxjDuOe3GZi8_Fragment
  | EntitySummary_Epsilon_Fragment
;

export type InspectMergedQueryVariables = Exact<{ [key: string]: never; }>;


export type InspectMergedQuery = (
  { pair: (
    { id: string, label: string }
    & { __typename: 'Alpha' | 'Beta' }
  ) | null, entities: Array<
    | (
      { id: string, label: string }
      & { __typename: 'Alpha' | 'Beta' | 'Delta' | 'Gamma' }
    )
    | (
      { epsilonCode: string, id: string, label: string }
      & { __typename: 'Epsilon' }
    )
  > }
  & { __typename: 'Query' }
);
