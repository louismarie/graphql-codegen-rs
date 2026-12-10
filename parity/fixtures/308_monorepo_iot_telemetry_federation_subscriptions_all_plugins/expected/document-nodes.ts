import gql from 'graphql-tag';
export const DeviceHeader = gql`
    fragment DeviceHeader on Device {
  serial
  firmware
  state
  lastSeenAt
}
    `;
export const IotInspectDeviceDoc = gql`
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
    ${DeviceHeader}`;
export const IotConfigureDeviceAlertDoc = gql`
    mutation ConfigureDeviceAlert($serial: String!, $rule: AlertThreshold!) {
  configureAlert(serial: $serial, rule: $rule) {
    ...DeviceHeader
  }
}
    ${DeviceHeader}`;
export const IotWatchReadingsDoc = gql`
    subscription WatchReadings($serial: String!) {
  readingReceived(serial: $serial) {
    id
    tempC
    recordedAt
  }
}
    `;