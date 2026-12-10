/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type PostWithMediaQueryVariables = Exact<{
  id: string | number;
  withCaption: boolean;
}>;


export type PostWithMediaQuery = {
  readonly __typename: 'Query',
  readonly post: {
    readonly __typename: 'Post',
    readonly title: string,
    readonly postId: string,
    readonly attachments: ReadonlyArray<
      | {
        readonly __typename: 'Clip',
        readonly durationSec: number,
        readonly id: string,
        readonly url: string
      }
      | {
        readonly __typename: 'Photo',
        readonly caption?: string | null,
        readonly id: string,
        readonly url: string
      }
    >
  } | null
};
