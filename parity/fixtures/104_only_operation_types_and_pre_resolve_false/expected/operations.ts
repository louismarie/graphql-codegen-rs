/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Priority =
  | 'HIGH'
  | 'LOW'
  | 'MEDIUM';

export type TaskFilter = {
  priorities?: Array<Priority> | null | undefined;
  since?: string | null | undefined;
};

export type TaskRowFragment = { __typename: 'Task', id: string, title: string, priority: Priority };

export type ListTasksQueryVariables = Exact<{
  filter?: TaskFilter | null | undefined;
  ids?: Array<string | number> | null | undefined;
}>;


export type ListTasksQuery = { tasks: Array<{ __typename: 'Task', createdAt: string, meta: unknown, id: string, title: string, priority: Priority }> };
