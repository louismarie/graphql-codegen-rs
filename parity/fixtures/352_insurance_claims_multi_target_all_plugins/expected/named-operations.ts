export const InsuranceClaimsOps = {
  Query: {
    ListClaimsPage: 'ListClaimsPage' as const
  },
  Mutation: {
    ExecuteSettlement: 'ExecuteSettlement' as const
  },
  Subscription: {
    WatchClaimState: 'WatchClaimState' as const
  },
  Fragment: {
    ClaimSummary: 'ClaimSummary' as const
  }
}