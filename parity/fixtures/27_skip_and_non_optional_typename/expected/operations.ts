/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type TaskFilter = {
  priority?: number;
  requiredId: string | number;
  search?: string | null | undefined;
  status?: TaskStatus | null | undefined;
  tags?: Array<string> | null | undefined;
};

export type TaskStatus =
  /** Completed */
  | 'DONE'
  /** Work in progress */
  | 'IN_PROGRESS'
  /** Task is queued */
  | 'OPEN';

export type TaskCoreFragment = { __typename: 'Task', id: string, title: string, notes: string | null, status: TaskStatus, tags: Array<string> | null };

export type FetchTasksQueryVariables = Exact<{
  id: string | number;
  filter?: TaskFilter | null | undefined;
  limit?: number | null | undefined;
  offset?: number | null | undefined;
  requiredFlag?: boolean;
}>;


export type FetchTasksQuery = { __typename: 'Query', task: { __typename: 'Task', comments: Array<string>, id: string, title: string, notes: string | null, status: TaskStatus, tags: Array<string> | null } | null, tasks: Array<{ __typename: 'Task', createdAt: string, id: string, title: string, notes: string | null, status: TaskStatus, tags: Array<string> | null }> };
