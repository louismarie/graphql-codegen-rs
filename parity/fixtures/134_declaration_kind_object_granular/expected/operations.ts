/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export interface CreateWorkspaceInput {
  readonly settings?: Record<string, unknown> | null | undefined;
  readonly slug: string;
}

export type GetWorkspaceQueryVariables = Exact<{
  id: string | number;
}>;


export type GetWorkspaceQuery = { readonly workspace: { readonly id: string, readonly slug: string, readonly settings: Record<string, unknown> | null } | null };

export type CreateWorkspaceMutationVariables = Exact<{
  input: CreateWorkspaceInput;
}>;


export type CreateWorkspaceMutation = { readonly createWorkspace: { readonly id: string, readonly slug: string } };
