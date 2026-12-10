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

export type WatchBotSubscriptionVariables = Exact<{
  botId: string | number;
}>;


export type WatchBotSubscription = { botTelemetry: { id: string, batteryPct: number, speedMps: number } };

export type RobotCoreFragment = { id: string, callsign: string, role: FleetRole, batteryPct: number };

export type DispatchBotMutationVariables = Exact<{
  botId: string | number;
  target: MissionTargetInput;
}>;


export type DispatchBotMutation = { assignMission: { id: string, callsign: string, role: FleetRole, batteryPct: number } };

export type GetBotByIdQueryVariables = Exact<{
  id: string | number;
}>;


export type GetBotByIdQuery = { bot: { id: string, callsign: string, role: FleetRole, batteryPct: number } | null };

export const EnterpriseGraphOps = {
  Query: {
    GetBotById: 'GetBotById' as const
  },
  Mutation: {
    DispatchBot: 'DispatchBot' as const
  },
  Subscription: {
    WatchBot: 'WatchBot' as const
  },
  Fragment: {
    RobotCore: 'RobotCore' as const
  }
}