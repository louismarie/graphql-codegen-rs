export const MlPlatformOps = {
  Query: {
    ListInferenceEndpoints: 'ListInferenceEndpoints' as const,
    RecentMlTraces: 'RecentMlTraces' as const
  },
  Mutation: {
    ScaleMlEndpoint: 'ScaleMlEndpoint' as const
  },
  Subscription: {
    StreamMlTraces: 'StreamMlTraces' as const
  },
  Fragment: {
    EndpointInfo: 'EndpointInfo' as const
  }
}