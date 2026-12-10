import type { TypedTypePolicies } from './apollo-helpers';
import { IotInspectDeviceDoc, IotWatchReadingsDoc } from './document-nodes';
import { TelemetryOps } from './named-operations';

export const policies: TypedTypePolicies = {
  Device: { keyFields: ['serial'] },
  Reading: { keyFields: ['id'] },
};
export const summary = [
  TelemetryOps.Subscription.WatchReadings,
  IotInspectDeviceDoc,
  IotWatchReadingsDoc,
] as const;
