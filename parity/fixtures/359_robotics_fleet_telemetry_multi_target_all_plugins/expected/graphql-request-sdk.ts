import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type FleetRole =
  | 'CARRIER'
  | 'INSPECTOR'
  | 'PICKER';

export type MissionTargetInput =
  {   dockStationId: string | number; waypointCode?: never; }
  |  { dockStationId?: never;   waypointCode: string; };

export type AssignBotMissionMutationVariables = Exact<{
  botId: string | number;
  target: MissionTargetInput;
}>;


export type AssignBotMissionMutation = { assignMission: { id: string, callsign: string, role: FleetRole, batteryPct: number } };

export type BotBadgeFragment = { id: string, callsign: string, role: FleetRole, batteryPct: number };

export type QueryFleetQueryVariables = Exact<{
  first?: number | null | undefined;
}>;


export type QueryFleetQuery = { fleet: { totalCount: number, pageInfo: { hasNextPage: boolean, endCursor: string | null }, edges: Array<{ cursor: string, node: { id: string, callsign: string, role: FleetRole, batteryPct: number, frames: Array<{ id: string, batteryPct: number, speedMps: number, recordedAt: Date }> } }> } };

export type WatchTelemetrySubscriptionVariables = Exact<{
  botId: string | number;
}>;


export type WatchTelemetrySubscription = { botTelemetry: { id: string, batteryPct: number, speedMps: number, recordedAt: Date } };

export const BotBadgeFragmentDoc = `
    fragment BotBadge on AutonomousBot {
  id
  callsign
  role
  batteryPct
}
    `;
export const AssignBotMissionDocument = `
    mutation AssignBotMission($botId: ID!, $target: MissionTargetInput!) {
  assignMission(botId: $botId, target: $target) {
    ...BotBadge
  }
}
    fragment BotBadge on AutonomousBot {
  id
  callsign
  role
  batteryPct
}`;
export const QueryFleetDocument = `
    query QueryFleet($first: Int = 20) {
  fleet(first: $first) {
    totalCount
    pageInfo {
      hasNextPage
      endCursor
    }
    edges {
      cursor
      node {
        ...BotBadge
        frames(limit: 5) {
          id
          batteryPct
          speedMps
          recordedAt
        }
      }
    }
  }
}
    fragment BotBadge on AutonomousBot {
  id
  callsign
  role
  batteryPct
}`;
export const WatchTelemetryDocument = `
    subscription WatchTelemetry($botId: ID!) {
  botTelemetry(botId: $botId) {
    id
    batteryPct
    speedMps
    recordedAt
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    AssignBotMission(variables: AssignBotMissionMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: AssignBotMissionMutation; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<AssignBotMissionMutation>(AssignBotMissionDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'AssignBotMission', 'mutation', variables);
    },
    QueryFleet(variables?: QueryFleetQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: QueryFleetQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<QueryFleetQuery>(QueryFleetDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'QueryFleet', 'query', variables);
    },
    WatchTelemetry(variables: WatchTelemetrySubscriptionVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: WatchTelemetrySubscription; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<WatchTelemetrySubscription>(WatchTelemetryDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'WatchTelemetry', 'subscription', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;