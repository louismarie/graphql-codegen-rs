/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type TaskStatus =
  /** Completed */
  | 'DONE'
  /** Work in progress */
  | 'IN_PROGRESS'
  /** Task is queued */
  | 'OPEN';

export type TaskBoardViewQueryVariables = Exact<{
  limit?: number | null | undefined;
}>;


export type TaskBoardViewQuery = { tasks: Array<{ tags: Array<string> | null, id: string, title: string, status: TaskStatus }> };

export type TaskCoreFragment = { id: string, title: string, status: TaskStatus };

export type GetTaskFromTsQueryVariables = Exact<{
  id: string | number;
}>;


export type GetTaskFromTsQuery = { task: { notes: string | null, id: string, title: string, status: TaskStatus } | null };

export type ListTasksCommentQueryVariables = Exact<{ [key: string]: never; }>;


export type ListTasksCommentQuery = { tasks: Array<{ id: string, createdAt: string }> };
