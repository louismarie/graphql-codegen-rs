/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type EventVisibility =
  | 'PRIVATE'
  | 'PUBLIC'
  | 'TEAM';

export type EventWindow = {
  endsAt: string;
  startsAt: string;
  visibility?: EventVisibility | null | undefined;
};

export type CalendarAgendaQueryVariables = Exact<{
  window: EventWindow;
}>;


export type CalendarAgendaQuery = { calendarEvents: Array<{ id: string, startsAt: string, endsAt: string, visibility: EventVisibility }> };
