export const RegionKind = {
  ApSouthKind: 'AP_SOUTH',
  EuWestKind: 'EU_WEST',
  UsEastKind: 'US_EAST'
} as const;

export type RegionKind = typeof RegionKind[keyof typeof RegionKind];
export const TierKind = {
  EnterpriseKind: 'tier_enterprise',
  FreeKind: 'tier_free',
  ProKind: 'tier_pro'
} as const;

export type TierKind = typeof TierKind[keyof typeof TierKind];