import type { ExecutionResult } from 'graphql';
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
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    AssignBotMission(variables: AssignBotMissionMutationVariables, options?: C): Promise<ExecutionResult<AssignBotMissionMutation, E>> {
      return requester<AssignBotMissionMutation, AssignBotMissionMutationVariables>(AssignBotMissionDocument, variables, options) as Promise<ExecutionResult<AssignBotMissionMutation, E>>;
    },
    QueryFleet(variables?: QueryFleetQueryVariables, options?: C): Promise<ExecutionResult<QueryFleetQuery, E>> {
      return requester<QueryFleetQuery, QueryFleetQueryVariables>(QueryFleetDocument, variables, options) as Promise<ExecutionResult<QueryFleetQuery, E>>;
    },
    WatchTelemetry(variables: WatchTelemetrySubscriptionVariables, options?: C): AsyncIterable<ExecutionResult<WatchTelemetrySubscription, E>> {
      return requester<WatchTelemetrySubscription, WatchTelemetrySubscriptionVariables>(WatchTelemetryDocument, variables, options) as AsyncIterable<ExecutionResult<WatchTelemetrySubscription, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;