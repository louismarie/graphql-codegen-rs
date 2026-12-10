export const TradingDeskOps = {
  Query: {
    ListDeskFills: 'ListDeskFills' as const
  },
  Mutation: {
    SubmitDeskOrder: 'SubmitDeskOrder' as const
  },
  Subscription: {
    WatchMarketTape: 'WatchMarketTape' as const
  },
  Fragment: {
    FillSummary: 'FillSummary' as const
  }
}