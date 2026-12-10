import type * as Types from '../types.js';

import type { NodeDetails_Book_Fragment, NodeDetails_Movie_Fragment } from '../shared/node.generated.js';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type RunSearchQueryVariables = Exact<{
  q: string;
}>;


export type RunSearchQuery = { search: Array<
    | NodeDetails_Book_Fragment
    | NodeDetails_Movie_Fragment
  > };
