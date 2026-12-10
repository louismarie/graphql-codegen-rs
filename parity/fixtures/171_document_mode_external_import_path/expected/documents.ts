import * as Operations from './external-docs';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type BookSummaryFragment = { id: string, title: string };

export type GetBookQueryVariables = Exact<{
  id: string | number;
}>;


export type GetBookQuery = { book: { pages: number, id: string, title: string } | null };

export type ListBooksQueryVariables = Exact<{ [key: string]: never; }>;


export type ListBooksQuery = { books: Array<{ id: string, title: string }> };



