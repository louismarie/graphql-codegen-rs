/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type TicketFilter = {
  min_priority?: number | null | undefined;
  status?: TicketStatus | null | undefined;
};

export type TicketStatus =
  | 'OPEN_NOW'
  | 'RESOLVED_V2'
  | 'in_progress';

export type TicketRowFragment = { id: string, subject: string, status: TicketStatus };

export type FetchTicketsQueryVariables = Exact<{
  filter?: TicketFilter | null | undefined;
}>;


export type FetchTicketsQuery = { list_tickets: Array<{ created_at: string, id: string, subject: string, status: TicketStatus, assigned_agent: { id: string, display_name: string } | null }> };
