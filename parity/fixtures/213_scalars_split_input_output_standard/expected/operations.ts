/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type ScheduleEventInput = {
  budgetCents: number | string;
  metadata?: Record<string, unknown> | null | undefined;
  recurrences?: Array<string> | null | undefined;
  startsAt: string;
  title: string;
};

export type EventsBetweenQueryVariables = Exact<{
  from: string;
  to: string;
}>;


export type EventsBetweenQuery = { eventsBetween: Array<{ id: string, title: string, startsAt: Date, budgetCents: bigint, metadata: unknown, recurrences: Array<Date> }> };

export type ScheduleEventMutationVariables = Exact<{
  input: ScheduleEventInput;
}>;


export type ScheduleEventMutation = { scheduleEvent: { id: string, startsAt: Date, budgetCents: bigint } };
