/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Level =
  | 'ERROR'
  | 'INFO'
  | 'WARN';

export type RecentLogsQueryVariables = Exact<{ [key: string]: never; }>;


export type RecentLogsQuery = { logs: Array<{ id: string, message: string, level: Level }> };

export type Unnamed_1_QueryVariables = Exact<{ [key: string]: never; }>;


export type Unnamed_1_Query = { logs: Array<{ id: string }> };
