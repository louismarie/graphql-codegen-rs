/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Priority =
  | 'HIGH'
  | 'LOW'
  | 'MEDIUM';

export type TaskFilter = {
  priority?: Priority | null | undefined;
  query?: string | null | undefined;
};

export type MemberSummaryFragment = { id: string, name: string };

export type BoardOverviewQueryVariables = Exact<{
  filter?: TaskFilter | null | undefined;
  includeEmail: boolean;
}>;


export type BoardOverviewQuery = { tasks: Array<{ id: string, title: string, priority: Priority, dueAt: string | null, assignee: { id: string, name: string, contact?: string | null } | null }>, activity: Array<
    | { __typename: 'Member', id: string, name: string }
    | { __typename: 'Task', id: string, title: string }
  > };
