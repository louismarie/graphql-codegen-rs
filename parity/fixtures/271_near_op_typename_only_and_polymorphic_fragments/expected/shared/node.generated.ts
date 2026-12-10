import type * as Types from '../types.js';

/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type NodeDetails_Book_Fragment = { title: string, id: string };

export type NodeDetails_Movie_Fragment = { title: string, durationMin: number, id: string };

export type NodeDetailsFragment =
  | NodeDetails_Book_Fragment
  | NodeDetails_Movie_Fragment
;
