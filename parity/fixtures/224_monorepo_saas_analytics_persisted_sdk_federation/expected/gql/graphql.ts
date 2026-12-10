/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type LoadSeriesQueryVariables = Exact<{
  since: string;
}>;


export type LoadSeriesQuery = { series: Array<
    | { __typename: 'CounterSeries', total: bigint, recordedAt: Date, id: string, name: string }
    | { __typename: 'GaugeSeries', current: number, recordedAt: Date, id: string, name: string }
  > };


export const LoadSeriesDocument = {"__meta__":{"hash":"sha256:844976898da0d32a0cb584238592166237affdc1471a169a0a2655f7f8d2a686"}} as unknown as DocumentNode<LoadSeriesQuery, LoadSeriesQueryVariables>;