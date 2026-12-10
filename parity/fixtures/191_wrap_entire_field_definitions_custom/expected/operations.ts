/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type MetricQuery = {
  readonly name: string;
  readonly windowSec?: number | null | undefined;
};

export type FetchMetricsQueryVariables = Exact<{
  input: MetricQuery;
}>;


export type FetchMetricsQuery = { readonly metrics: ReadonlyArray<{ readonly name: string, readonly value: number, readonly labels: ReadonlyArray<string> | null, readonly note: string | null }> };
