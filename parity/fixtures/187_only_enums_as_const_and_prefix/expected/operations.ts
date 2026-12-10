/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type RegionKind =
  | 'AP_SOUTH'
  | 'EU_WEST'
  | 'US_EAST';

export type TierKind =
  | 'tier_enterprise'
  | 'tier_free'
  | 'tier_pro';

export type ApiGetDeploymentQueryVariablesKind = Exact<{
  id: string | number;
}>;


export type ApiGetDeploymentQueryKind = { deployment: { id: string, region: RegionKind, tier: TierKind } | null };
