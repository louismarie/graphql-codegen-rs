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

export type TaskCoreFragment = { id: string, title: string, status: TaskStatus };

export type GetTaskOneQueryVariables = Exact<{
  id: string | number;
}>;


export type GetTaskOneQuery = { task: { id: string, title: string, status: TaskStatus } | null };

export type ListAllTasksQueryVariables = Exact<{ [key: string]: never; }>;


export type ListAllTasksQuery = { tasks: Array<{ notes: string | null, id: string, title: string, status: TaskStatus }> };
