/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
type EntryLabel_ArchiveRecord_Fragment = { id: string, label: string };

type EntryLabel_Book_Fragment = { id: string, label: string };

export type EntryLabelFragment =
  | EntryLabel_ArchiveRecord_Fragment
  | EntryLabel_Book_Fragment
;

export type CatalogAndBookQueryVariables = Exact<{
  id: string | number;
  locale?: string | null | undefined;
}>;


export type CatalogAndBookQuery = { catalog: Array<
    | { __typename: 'ArchiveRecord', shelf: string, id: string, label: string }
    | { __typename: 'Book', available: boolean, id: string, label: string, localized: string }
  >, book: { isbn: string, id: string, label: string } | null };
