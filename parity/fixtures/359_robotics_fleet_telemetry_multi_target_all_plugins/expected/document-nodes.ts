import { gql } from '@apollo/client';
export const RobFragBotBadgeDoc = /*#__PURE__*/ gql`
    fragment BotBadge on AutonomousBot {
  id
  callsign
  role
  batteryPct
}
    `;
export const RobAssignBotMissionDoc = /*#__PURE__*/ gql`
    mutation AssignBotMission($botId: ID!, $target: MissionTargetInput!) {
  assignMission(botId: $botId, target: $target) {
    ...BotBadge
  }
}
    ${RobFragBotBadgeDoc}`;
export const RobQueryFleetDoc = /*#__PURE__*/ gql`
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
    ${RobFragBotBadgeDoc}`;
export const RobWatchTelemetryDoc = /*#__PURE__*/ gql`
    subscription WatchTelemetry($botId: ID!) {
  botTelemetry(botId: $botId) {
    id
    batteryPct
    speedMps
    recordedAt
  }
}
    `;