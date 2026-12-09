/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Severity =
  | 'CRITICAL'
  | 'HIGH'
  | 'LOW'
  | '%future added value';

export type ListIncidentsQueryVariables = Exact<{
  severity?: Severity | null | undefined;
}>;


export type ListIncidentsQuery = { readonly incidents: ReadonlyArray<{ readonly id: string, readonly severity: Severity, readonly channel:
      | { readonly __typename: 'EmailAlert', readonly recipient: string }
      | { readonly __typename: 'WebhookAlert', readonly endpoint: string }
     }> };
