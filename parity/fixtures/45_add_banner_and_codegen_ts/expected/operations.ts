/* eslint-disable */
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type ReleaseChannel =
  | 'BETA'
  | 'CANARY'
  | 'STABLE';

export type LatestReleaseQueryVariables = Exact<{
  channel?: ReleaseChannel | null | undefined;
}>;


export type LatestReleaseQuery = { latestRelease: { id: string, version: string, channel: ReleaseChannel, publishedAt: string } | null };
