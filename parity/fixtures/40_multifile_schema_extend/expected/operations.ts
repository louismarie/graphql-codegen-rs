/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type SearchFilter = {
  limit?: number;
  query?: string | null | undefined;
  role?: UserRole | null | undefined;
};

export type UserRole =
  | 'ADMIN'
  | 'AUDITOR'
  | 'GUEST'
  | 'MEMBER';

export type SearchWorkspaceQueryVariables = Exact<{
  filter?: SearchFilter | null | undefined;
  userId: string | number;
}>;


export type SearchWorkspaceQuery = { user: { id: string, version: number, createdAt: string, name: string, role: UserRole, email: string | null } | null, search: Array<
    | { __typename: 'Article', id: string, title: string, author: { id: string, name: string } }
    | { __typename: 'User', id: string, name: string, role: UserRole }
  > };

export type PublishArticleMutationVariables = Exact<{
  title: string;
  authorId: string | number;
}>;


export type PublishArticleMutation = { publishArticle: { id: string, version: number, title: string, createdAt: string } };
