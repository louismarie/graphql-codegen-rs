export const Pass14Operations = {
  Query: {
    LoadOrganization: 'LoadOrganization' as const,
    ListOrganizations: 'ListOrganizations' as const
  },
  Mutation: {
    CreditOrg: 'CreditOrg' as const
  },
  Subscription: {
    WatchOrgAudit: 'WatchOrgAudit' as const
  },
  Fragment: {
    OrgCard: 'OrgCard' as const,
    AuditLine: 'AuditLine' as const
  }
}