/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export interface DocumentFilter {
  limit?: number | null | undefined;
  titleContains?: string | null | undefined;
}

export type ListDocumentsQueryVariables = Exact<{
  filter?: DocumentFilter | null | undefined;
}>;


export interface ListDocumentsQuery { documents: Array<{ id: string, createdBy: string, title: string }> }
