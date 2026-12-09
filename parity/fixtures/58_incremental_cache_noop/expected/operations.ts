/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Environment =
  | 'DEVELOPMENT'
  | 'PRODUCTION'
  | 'STAGING';

export type ListReleasesQueryVariables = Exact<{
  environment?: Environment | null | undefined;
}>;


export type ListReleasesQuery = { releases: Array<{ id: string, version: string, environment: Environment, sha256: string, deployedAt: string }> };

export type LatestProdReleaseQueryVariables = Exact<{ [key: string]: never; }>;


export type LatestProdReleaseQuery = { latestRelease: { id: string, version: string, sha256: string } | null };
