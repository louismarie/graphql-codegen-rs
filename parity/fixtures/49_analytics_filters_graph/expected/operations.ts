/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type EventBoolExp = {
  _and?: Array<EventBoolExp> | null | undefined;
  _not?: EventBoolExp | null | undefined;
  _or?: Array<EventBoolExp> | null | undefined;
  durationMs?: IntComparisonExp | null | undefined;
  eventName?: StringComparisonExp | null | undefined;
  occurredAt?: TimestampComparisonExp | null | undefined;
  quantity?: IntComparisonExp | null | undefined;
  revenue?: NumericComparisonExp | null | undefined;
  session?: SessionBoolExp | null | undefined;
};

export type EventInsertInput = {
  durationMs?: number | null | undefined;
  eventName: string;
  id?: string | null | undefined;
  occurredAt?: string | null | undefined;
  properties?: Record<string, unknown> | null | undefined;
  quantity?: number | null | undefined;
  revenue?: string | null | undefined;
  sessionId: string;
};

export type IntComparisonExp = {
  _eq?: number | null | undefined;
  _gt?: number | null | undefined;
  _gte?: number | null | undefined;
  _in?: Array<number> | null | undefined;
  _is_null?: boolean | null | undefined;
  _lt?: number | null | undefined;
  _lte?: number | null | undefined;
  _neq?: number | null | undefined;
};

export type NumericComparisonExp = {
  _eq?: string | null | undefined;
  _gt?: string | null | undefined;
  _gte?: string | null | undefined;
  _is_null?: boolean | null | undefined;
  _lt?: string | null | undefined;
  _lte?: string | null | undefined;
};

export type SessionBoolExp = {
  _and?: Array<SessionBoolExp> | null | undefined;
  _not?: SessionBoolExp | null | undefined;
  _or?: Array<SessionBoolExp> | null | undefined;
  campaign?: StringComparisonExp | null | undefined;
  country?: StringComparisonExp | null | undefined;
  events?: EventBoolExp | null | undefined;
  startedAt?: TimestampComparisonExp | null | undefined;
};

export type StringComparisonExp = {
  _eq?: string | null | undefined;
  _ilike?: string | null | undefined;
  _in?: Array<string> | null | undefined;
  _is_null?: boolean | null | undefined;
  _like?: string | null | undefined;
  _neq?: string | null | undefined;
  _nin?: Array<string> | null | undefined;
};

export type TimestampComparisonExp = {
  _eq?: string | null | undefined;
  _gt?: string | null | undefined;
  _gte?: string | null | undefined;
  _is_null?: boolean | null | undefined;
  _lt?: string | null | undefined;
  _lte?: string | null | undefined;
};

export type RevenueBreakdownQueryVariables = Exact<{
  where?: EventBoolExp | null | undefined;
  limit?: number | null | undefined;
}>;


export type RevenueBreakdownQuery = { events_aggregate: { aggregate: { count: number, sum: { revenue: string | null, quantity: number | null } | null, avg: { durationMs: number | null, revenue: number | null } | null, min: { occurredAt: string | null } | null, max: { occurredAt: string | null } | null } | null, nodes: Array<{ id: string, eventName: string, revenue: string, quantity: number, durationMs: number | null, occurredAt: string, session: { id: string, country: string, campaign: string | null } }> } };

export type UpsertAnalyticsEventsMutationVariables = Exact<{
  objects: Array<EventInsertInput> | EventInsertInput;
  conflictWhere?: EventBoolExp | null | undefined;
}>;


export type UpsertAnalyticsEventsMutation = { insert_events: { affected_rows: number, returning: Array<{ id: string, eventName: string, revenue: string, quantity: number, occurredAt: string }> } | null };
