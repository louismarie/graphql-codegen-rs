export const SmartGridOps = {
  Query: {
    ListSmartMeters: 'ListSmartMeters' as const,
    MeterHistory: 'MeterHistory' as const
  },
  Mutation: {
    DispatchGridCurtailment: 'DispatchGridCurtailment' as const
  },
  Subscription: {
    LiveReading: 'LiveReading' as const
  },
  Fragment: {
    MeterCard: 'MeterCard' as const
  }
}