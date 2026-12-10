/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type CommonMediaFragment = (
  { id: string, url: string }
  & { __typename: 'Audio' | 'Image' | 'Video' }
);

export type GetMediaLibraryQueryVariables = Exact<{ [key: string]: never; }>;


export type GetMediaLibraryQuery = (
  { media: Array<
    | (
      { durationSec: number, id: string, url: string }
      & { __typename: 'Audio' | 'Video' }
    )
    | (
      { id: string, url: string }
      & { __typename: 'Image' }
    )
  >, attachments: Array<
    | (
      { id: string, url: string, durationSec: number }
      & { __typename: 'Audio' | 'Video' }
    )
    | (
      { id: string, url: string, width: number, height: number }
      & { __typename: 'Image' }
    )
  > }
  & { __typename: 'Query' }
);
