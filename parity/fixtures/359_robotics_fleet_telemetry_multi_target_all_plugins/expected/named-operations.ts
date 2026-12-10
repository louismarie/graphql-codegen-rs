export const RoboticsFleetOps = {
  Query: {
    QueryFleet: 'QueryFleet' as const
  },
  Mutation: {
    AssignBotMission: 'AssignBotMission' as const
  },
  Subscription: {
    WatchTelemetry: 'WatchTelemetry' as const
  },
  Fragment: {
    BotBadge: 'BotBadge' as const
  }
}