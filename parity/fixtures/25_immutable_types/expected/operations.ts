/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type TaskFilter = {
  readonly priority?: number;
  readonly requiredId: string | number;
  readonly search?: string | null | undefined;
  readonly status?: TaskStatus | null | undefined;
  readonly tags?: ReadonlyArray<string> | null | undefined;
};

export type TaskStatus =
  /** Completed */
  | 'DONE'
  /** Work in progress */
  | 'IN_PROGRESS'
  /** Task is queued */
  | 'OPEN';

export type TaskCoreFragment = { readonly id: string, readonly title: string, readonly notes: string | null, readonly status: TaskStatus, readonly tags: ReadonlyArray<string> | null };

export type FetchTasksQueryVariables = Exact<{
  id: string | number;
  filter?: TaskFilter | null | undefined;
  limit?: number | null | undefined;
  offset?: number | null | undefined;
  requiredFlag?: boolean;
}>;


export type FetchTasksQuery = { readonly task: { readonly comments: ReadonlyArray<string>, readonly id: string, readonly title: string, readonly notes: string | null, readonly status: TaskStatus, readonly tags: ReadonlyArray<string> | null } | null, readonly tasks: ReadonlyArray<{ readonly createdAt: string, readonly id: string, readonly title: string, readonly notes: string | null, readonly status: TaskStatus, readonly tags: ReadonlyArray<string> | null }> };
