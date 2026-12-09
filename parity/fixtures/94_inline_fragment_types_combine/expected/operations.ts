/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
type MediaCore_Photo_Fragment = { id: string, title: string };

type MediaCore_Video_Fragment = { id: string, title: string };

export type MediaCoreFragment =
  | MediaCore_Photo_Fragment
  | MediaCore_Video_Fragment
;

type MediaDetails_Photo_Fragment = { width: number };

type MediaDetails_Video_Fragment = { durationSec: number };

export type MediaDetailsFragment =
  | MediaDetails_Photo_Fragment
  | MediaDetails_Video_Fragment
;

export type GetFeedQueryVariables = Exact<{ [key: string]: never; }>;


export type GetFeedQuery = { feed: Array<
    | (
      { __typename: 'Photo' }
      & MediaCore_Photo_Fragment
      & MediaDetails_Photo_Fragment
    )
    | (
      { __typename: 'Video' }
      & MediaCore_Video_Fragment
      & MediaDetails_Video_Fragment
    )
  > };
