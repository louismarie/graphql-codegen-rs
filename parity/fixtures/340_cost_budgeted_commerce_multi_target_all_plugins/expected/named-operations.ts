export const CostCommerceOps = {
  Query: {
    SearchCostCatalog: 'SearchCostCatalog' as const,
    ListCostProducts: 'ListCostProducts' as const
  },
  Mutation: {
    PlaceCostOrder: 'PlaceCostOrder' as const
  },
  Subscription: {
    WatchCostPrice: 'WatchCostPrice' as const
  },
  Fragment: {
    ProdCard: 'ProdCard' as const
  }
}