import type * as ApiTypes from '@acme/graphql-types';

import type { TicketCoreFragment } from '../shared/ticket.gql';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type GetTicketQueryVariables = Exact<{
  id: string | number;
}>;


export type GetTicketQuery = { ticket: TicketCoreFragment | null };
