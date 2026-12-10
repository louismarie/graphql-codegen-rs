export const TelemetryOps = {
  Query: {
    InspectDevice: 'InspectDevice' as const
  },
  Mutation: {
    ConfigureDeviceAlert: 'ConfigureDeviceAlert' as const
  },
  Subscription: {
    WatchReadings: 'WatchReadings' as const
  },
  Fragment: {
    DeviceHeader: 'DeviceHeader' as const
  }
}