export const Pass16GrandOps = {
  Query: {
    LoadPlatformFeed: 'LoadPlatformFeed' as const,
    ListGrandClusters: 'ListGrandClusters' as const
  },
  Mutation: {
    AllocateClusterQuota: 'AllocateClusterQuota' as const
  },
  Subscription: {
    WatchGrandCostEvents: 'WatchGrandCostEvents' as const
  },
  Fragment: {
    GrandClusterCard: 'GrandClusterCard' as const
  }
}