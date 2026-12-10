import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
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

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    InspectDevice(variables: InspectDeviceQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: InspectDeviceQuery; errors?: GraphQLError[]; extensions?: any; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<InspectDeviceQuery>(InspectDeviceDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'InspectDevice', 'query', variables);
    },
    ConfigureDeviceAlert(variables: ConfigureDeviceAlertMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: ConfigureDeviceAlertMutation; errors?: GraphQLError[]; extensions?: any; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<ConfigureDeviceAlertMutation>(ConfigureDeviceAlertDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'ConfigureDeviceAlert', 'mutation', variables);
    },
    WatchReadings(variables: WatchReadingsSubscriptionVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: WatchReadingsSubscription; errors?: GraphQLError[]; extensions?: any; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<WatchReadingsSubscription>(WatchReadingsDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'WatchReadings', 'subscription', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;