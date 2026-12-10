import type * as Types from '../../types';

/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type GetArticleQueryVariables = Exact<{
  id: string | number;
}>;


export type GetArticleQuery = { article: { published: boolean, id: string, title: string } | null };

export const FileOps = {
  Query: {
    GetArticle: 'GetArticle' as const
  }
}