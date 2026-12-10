import type * as Types from '../types';

/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type MemberHandleFragment = { id: string, handle: string };

export type MemberRoleFragment = { role: string };
