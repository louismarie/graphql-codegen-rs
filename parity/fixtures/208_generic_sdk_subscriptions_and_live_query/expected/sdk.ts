/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AlertFieldsFragment = { id: string, severity: string, message: string };

export type LiveAlertsQueryVariables = Exact<{
  minSeverity?: string | null | undefined;
}>;


export type LiveAlertsQuery = { activeAlerts: Array<{ id: string, severity: string, message: string }> };

export type WatchAlertsSubscriptionVariables = Exact<{
  channel: string;
}>;


export type WatchAlertsSubscription = { alertStream: { id: string, severity: string, message: string } };

export const AlertFieldsFragmentDoc = `
    fragment AlertFields on Alert {
  id
  severity
  message
}
    `;
export const LiveAlertsDocument = `
    query LiveAlerts($minSeverity: String = "WARN") @live {
  activeAlerts(minSeverity: $minSeverity) {
    ...AlertFields
  }
}
    fragment AlertFields on Alert {
  id
  severity
  message
}`;
export const WatchAlertsDocument = `
    subscription WatchAlerts($channel: String!) {
  alertStream(channel: $channel) {
    ...AlertFields
  }
}
    fragment AlertFields on Alert {
  id
  severity
  message
}`;
export type Requester<C = {}> = <R, V>(doc: string, vars?: V, options?: C) => Promise<R> | AsyncIterable<R>
export function getSdk<C>(requester: Requester<C>) {
  return {
    LiveAlerts(variables?: LiveAlertsQueryVariables, options?: C): AsyncIterable<LiveAlertsQuery> {
      return requester<LiveAlertsQuery, LiveAlertsQueryVariables>(LiveAlertsDocument, variables, options) as AsyncIterable<LiveAlertsQuery>;
    },
    WatchAlerts(variables: WatchAlertsSubscriptionVariables, options?: C): AsyncIterable<WatchAlertsSubscription> {
      return requester<WatchAlertsSubscription, WatchAlertsSubscriptionVariables>(WatchAlertsDocument, variables, options) as AsyncIterable<WatchAlertsSubscription>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;