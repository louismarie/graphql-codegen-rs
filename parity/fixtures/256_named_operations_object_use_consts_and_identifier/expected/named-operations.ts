export const OperationsCatalog = {
  Query: {
    GetOrder: 'GetOrder' as const,
    RecentOrders: 'RecentOrders' as const
  },
  Mutation: {
    CancelOrder: 'CancelOrder' as const
  },
  Subscription: {
    WatchOrderStatus: 'WatchOrderStatus' as const
  },
  Fragment: {
    OrderCore: 'OrderCore' as const
  }
}