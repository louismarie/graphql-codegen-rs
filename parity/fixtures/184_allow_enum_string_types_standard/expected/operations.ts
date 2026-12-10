/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Role =
  | 'ADMIN'
  | 'EDITOR'
  | 'VIEWER';

export type Visibility =
  | 'PRIVATE'
  | 'PUBLIC';

export type GetDocumentQueryVariables = Exact<{
  id: string | number;
  minRole?: Role | null | undefined;
}>;


export type GetDocumentQuery = { document: { id: string, title: string, visibility: Visibility, ownerRole: Role | null } | null };
