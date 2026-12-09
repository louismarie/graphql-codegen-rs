import type * as Types from '../../../types';

import type { MaskedUserFragment } from '../../../shared/user.generated';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Role =
  | 'ADMIN'
  | 'GUEST'
  | 'MEMBER';

export type AccountProfileQueryVariables = Exact<{
  id: string | number;
}>;


export type AccountProfileQuery = { user: (
    { email: string | null, role: Types.Role }
    & { ' $fragmentRefs'?: { 'MaskedUserFragment': MaskedUserFragment } }
  ) | null };
