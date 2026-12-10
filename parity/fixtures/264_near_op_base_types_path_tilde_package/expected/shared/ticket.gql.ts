import type * as ApiTypes from '@acme/graphql-types';

/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type TicketPriority =
  | 'HIGH'
  | 'LOW'
  | 'URGENT';

export type TicketCoreFragment = { id: string, subject: string, priority: ApiTypes.TicketPriority };
