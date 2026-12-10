export const CustomsErpOps = {
  Query: {
    ListCustomsShipments: 'ListCustomsShipments' as const
  },
  Mutation: {
    ApproveCustoms: 'ApproveCustoms' as const
  },
  Subscription: {
    WatchCustoms: 'WatchCustoms' as const
  },
  Fragment: {
    ShipmentCard: 'ShipmentCard' as const
  }
}