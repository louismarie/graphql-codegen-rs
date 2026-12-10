export const GrandOperations = {
  Query: {
    FindTenant: 'FindTenant' as const,
    ListTenants: 'ListTenants' as const
  },
  Mutation: {
    UpdateTenantBudget: 'UpdateTenantBudget' as const
  },
  Subscription: {
    WatchTenant: 'WatchTenant' as const
  },
  Fragment: {
    TenantCard: 'TenantCard' as const
  }
}