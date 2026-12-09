/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Channel =
  | 'EMAIL'
  | 'PUSH'
  | 'SMS';

export type LookupBy =
  {   readonly actor: string; readonly id?: never; }
  |  { readonly actor?: never;   readonly id: string | number; };

export type GetTimelineQueryVariables = Exact<{
  lookup?: LookupBy | null | undefined;
  channels?: ReadonlyArray<Channel> | Channel | null | undefined;
}>;


export type GetTimelineQuery = { readonly timeline: ReadonlyArray<
    | { readonly id: string, readonly at: string, readonly channel: Channel, readonly tags: ReadonlyArray<string> }
    | { readonly id: string, readonly at: string, readonly actor: string }
  > };
