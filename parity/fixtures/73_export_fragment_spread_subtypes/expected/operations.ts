/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type MediaCard_Book_Fragment = { __typename: 'Book', id: string, title: string, isbn: string };

export type MediaCard_Podcast_Fragment = { __typename: 'Podcast', id: string, title: string, episodeCount: number };

export type MediaCardFragment =
  | MediaCard_Book_Fragment
  | MediaCard_Podcast_Fragment
;

export type CatalogQueryVariables = Exact<{ [key: string]: never; }>;


export type CatalogQuery = { catalog: Array<
    | { __typename: 'Book', id: string, title: string, isbn: string }
    | { __typename: 'Podcast', id: string, title: string, episodeCount: number }
  > };
