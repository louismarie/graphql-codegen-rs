import type * as Types from '../../types';

/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Role =
  | 'ADMIN'
  | 'GUEST'
  | 'MEMBER';

export type SharedUserCardFragment = { id: string, name: string, role: Types.Role };
