/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
type FeedItem_Comment_Fragment = { id: string, text: string, author: { id: string, name: string } };

type FeedItem_User_Fragment = { id: string, name: string, email: string | null };

export type FeedItemFragment =
  | FeedItem_Comment_Fragment
  | FeedItem_User_Fragment
;

export type UserBaseFragment = { id: string, name: string };

export type UserEmailFragment = { id: string, email: string | null };

export type LoadFeedQueryVariables = Exact<{ [key: string]: never; }>;


export type LoadFeedQuery = { feed: Array<
    | { id: string, text: string, author: { id: string, name: string } }
    | { id: string, name: string, email: string | null }
  > };
