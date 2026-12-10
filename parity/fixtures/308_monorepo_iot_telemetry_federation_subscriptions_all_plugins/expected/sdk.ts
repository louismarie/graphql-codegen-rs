/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AlertThreshold =
  {   maxTempC: number; minBatteryPct?: never; }
  |  { maxTempC?: never;   minBatteryPct: number; };

export type DeviceState =
  | 'DEGRADED'
  | 'OFFLINE'
  | 'ONLINE';

export type DeviceHeaderFragment = { serial: string, firmware: string, state: DeviceState, lastSeenAt: string };

export type InspectDeviceQueryVariables = Exact<{
  serial: string;
}>;


export type InspectDeviceQuery = { device: { serial: string, firmware: string, state: DeviceState, lastSeenAt: string } | null, readings: Array<{ id: string, tempC: number, batteryPct: number, recordedAt: string }> };

export type ConfigureDeviceAlertMutationVariables = Exact<{
  serial: string;
  rule: AlertThreshold;
}>;


export type ConfigureDeviceAlertMutation = { configureAlert: { serial: string, firmware: string, state: DeviceState, lastSeenAt: string } };

export type WatchReadingsSubscriptionVariables = Exact<{
  serial: string;
}>;


export type WatchReadingsSubscription = { readingReceived: { id: string, tempC: number, recordedAt: string } };

export const DeviceHeaderFragmentDoc = `
    fragment DeviceHeader on Device {
  serial
  firmware
  state
  lastSeenAt
}
    `;
export const InspectDeviceDocument = `
    query InspectDevice($serial: String!) {
  device(serial: $serial) {
    ...DeviceHeader
  }
  readings(serial: $serial, limit: 10) {
    id
    tempC
    batteryPct
    recordedAt
  }
}
    fragment DeviceHeader on Device {
  serial
  firmware
  state
  lastSeenAt
}`;
export const ConfigureDeviceAlertDocument = `
    mutation ConfigureDeviceAlert($serial: String!, $rule: AlertThreshold!) {
  configureAlert(serial: $serial, rule: $rule) {
    ...DeviceHeader
  }
}
    fragment DeviceHeader on Device {
  serial
  firmware
  state
  lastSeenAt
}`;
export const WatchReadingsDocument = `
    subscription WatchReadings($serial: String!) {
  readingReceived(serial: $serial) {
    id
    tempC
    recordedAt
  }
}
    `;
export type Requester<C = {}> = <R, V>(doc: string, vars?: V, options?: C) => Promise<R> | AsyncIterable<R>
export function getSdk<C>(requester: Requester<C>) {
  return {
    InspectDevice(variables: InspectDeviceQueryVariables, options?: C): Promise<InspectDeviceQuery> {
      return requester<InspectDeviceQuery, InspectDeviceQueryVariables>(InspectDeviceDocument, variables, options) as Promise<InspectDeviceQuery>;
    },
    ConfigureDeviceAlert(variables: ConfigureDeviceAlertMutationVariables, options?: C): Promise<ConfigureDeviceAlertMutation> {
      return requester<ConfigureDeviceAlertMutation, ConfigureDeviceAlertMutationVariables>(ConfigureDeviceAlertDocument, variables, options) as Promise<ConfigureDeviceAlertMutation>;
    },
    WatchReadings(variables: WatchReadingsSubscriptionVariables, options?: C): AsyncIterable<WatchReadingsSubscription> {
      return requester<WatchReadingsSubscription, WatchReadingsSubscriptionVariables>(WatchReadingsDocument, variables, options) as AsyncIterable<WatchReadingsSubscription>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;