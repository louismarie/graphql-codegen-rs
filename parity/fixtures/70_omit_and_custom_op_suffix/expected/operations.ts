/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
type EntityFields_Book = { title: string, id: string };

type EntityFields_Magazine = { issueNumber: number, id: string };

export type EntityFields =
  | EntityFields_Book
  | EntityFields_Magazine
;

export type FetchEntityVariables = Exact<{
  id: string | number;
}>;


export type FetchEntityResult = { entity:
    | { title: string, id: string }
    | { issueNumber: number, id: string }
   | null };

export type RenameBookVariables = Exact<{
  id: string | number;
  title: string;
}>;


export type RenameBookResult = { renameBook: { id: string, title: string } };
