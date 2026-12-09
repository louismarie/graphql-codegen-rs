/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** Priority scale */
export type Priority =
  /** Highest urgency */
  | 100
  | 50
  | 'LOW'
  | 'NORMAL';

export type Status =
  | 'DONE'
  | 'IN_PROGRESS'
  | 'OPEN';

export type ListTicketsQueryVariables = Exact<{
  status?: Status | null | undefined;
  priority?: Priority | null | undefined;
}>;


export type ListTicketsQuery = { tickets: Array<{ id: string, title: string, priority: Priority, status: Status }> };
