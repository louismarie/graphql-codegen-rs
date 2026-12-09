/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type TicketStage =
  | 'CLOSED'
  | 'IN_PROGRESS'
  | 'OPEN'
  | 'Value2'
  | 'inProgress';

export type TicketsByStageQueryVariables = Exact<{
  stages?: Array<TicketStage> | TicketStage;
}>;


export type TicketsByStageQuery = { tickets: Array<{ id: string, subject: string, stage: TicketStage }> };
