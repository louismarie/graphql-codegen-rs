/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Env =
  | 'DEV'
  | 'PROD'
  | 'STAGING';

export type ServiceStatusQueryVariables = Exact<{
  id: string | number;
  env?: Env | null | undefined;
}>;


export type ServiceStatusQuery = { service: { id: string, name: string, env: Env, fallbackEnv: Env | null, endpoints: Array<string> } | null };
