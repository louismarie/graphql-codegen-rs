import type * as Types from '../types';

/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type RelayPageInfoFragment = { hasNextPage: boolean, hasPreviousPage: boolean, startCursor: string | null, endCursor: string | null };

export type ActorSummary_Bot_Fragment = { login: string, avatarUrl: string, url: string };

export type ActorSummary_User_Fragment = { login: string, avatarUrl: string, url: string };

export type ActorSummaryFragment =
  | ActorSummary_Bot_Fragment
  | ActorSummary_User_Fragment
;
