import { RepoDashboard, WatchIncidents, DevOpsNamed } from './document-nodes';

export const ops = [
  RepoDashboard.kind,
  WatchIncidents.kind,
  DevOpsNamed.Query.RepoDashboard,
  DevOpsNamed.Subscription.WatchIncidents,
] as const;
