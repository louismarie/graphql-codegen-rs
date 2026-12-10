import type * as SchemaTypes from '../types';

/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type UserContactFragment = { email: string | null, avatarUrl: string | null };
