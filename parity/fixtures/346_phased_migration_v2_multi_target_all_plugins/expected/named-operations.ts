export const PhasedMigrationOps = {
  Query: {
    GetMigratedAccount: 'GetMigratedAccount' as const
  },
  Mutation: {
    UpdateMigratedBilling: 'UpdateMigratedBilling' as const
  },
  Subscription: {
    WatchMigratedAccount: 'WatchMigratedAccount' as const
  },
  Fragment: {
    AccSummary: 'AccSummary' as const
  }
}