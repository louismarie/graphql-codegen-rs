/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export interface ProjectFilter {
  readonly parent: ProjectFilter | null | undefined;
  readonly search: string | null | undefined;
}

export type ProjectCoreFragment = { readonly id: string, readonly name: string, readonly description: string | null };

export type ListProjectsQueryVariables = Exact<{
  filter: ProjectFilter | null | undefined;
}>;


export interface ListProjectsQuery { readonly projects: ReadonlyArray<{ readonly createdAt: string, readonly id: string, readonly name: string, readonly description: string | null }> }
