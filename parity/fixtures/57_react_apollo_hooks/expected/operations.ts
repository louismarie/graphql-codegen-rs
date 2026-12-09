/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type CreateTaskInput = {
  state?: TaskState | null | undefined;
  title: string;
};

export type TaskState =
  | 'DONE'
  | 'IN_PROGRESS'
  | 'TODO';

export type TaskCardFragment = { id: string, title: string, state: TaskState, updatedAt: string };

export type ServerVersionQueryVariables = Exact<{ [key: string]: never; }>;


export type ServerVersionQuery = { serverVersion: string };

export type ListTasksQueryVariables = Exact<{
  state?: TaskState | null | undefined;
}>;


export type ListTasksQuery = { tasks: Array<{ id: string, title: string, state: TaskState, updatedAt: string }> };

export type GetTaskQueryVariables = Exact<{
  id: string | number;
}>;


export type GetTaskQuery = { task: { id: string, title: string, state: TaskState, updatedAt: string } | null };

export type CreateTaskMutationVariables = Exact<{
  input: CreateTaskInput;
}>;


export type CreateTaskMutation = { createTask: { id: string, title: string, state: TaskState, updatedAt: string } };

export type OnTaskChangedSubscriptionVariables = Exact<{
  taskId: string | number;
}>;


export type OnTaskChangedSubscription = { taskChanged: { id: string, title: string, state: TaskState, updatedAt: string } };
