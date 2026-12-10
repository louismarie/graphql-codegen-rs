export const BillingOperations = {
  Query: {
    GetSubscriptionAccount: 'GetSubscriptionAccount' as const
  },
  Mutation: {
    UpgradePlan: 'UpgradePlan' as const
  },
  Subscription: {
    OnInvoiceIssued: 'OnInvoiceIssued' as const
  },
  Fragment: {
    BillableSummary: 'BillableSummary' as const
  }
}