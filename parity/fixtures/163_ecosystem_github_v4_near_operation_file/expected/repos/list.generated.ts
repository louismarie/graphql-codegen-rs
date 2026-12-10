import type * as Types from '../types';

import type { RelayPageInfoFragment } from '../shared/fragments.generated';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type OrderDirection =
  | 'ASC'
  | 'DESC';

export type RepositoryOrder = {
  direction: OrderDirection;
  field: RepositoryOrderField;
};

export type RepositoryOrderField =
  | 'CREATED_AT'
  | 'NAME'
  | 'STARGAZERS'
  | 'UPDATED_AT';

export type ListViewerReposQueryVariables = Exact<{
  first?: number | null | undefined;
  order?: Types.RepositoryOrder | null | undefined;
}>;


export type ListViewerReposQuery = { viewer: { id: string, login: string, repositories: { totalCount: number, pageInfo: RelayPageInfoFragment, nodes: Array<{ id: string, nameWithOwner: string, stargazerCount: number, isPrivate: boolean } | null> | null } } };
