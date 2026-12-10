import { gql } from 'graphql-tag';
export const BotFragFrameDataGql = /*#__PURE__*/ gql`
    fragment FrameData on TelemetryFrame {
  id
  batteryPct
  speedMps
  recordedAt
}
    `;
export const BotFragBotFullGql = /*#__PURE__*/ gql`
    fragment BotFull on AutonomousBot {
  id
  callsign
  role
  batteryPct
  frames(limit: 5) {
    ...FrameData
  }
}
    ${BotFragFrameDataGql}`;
export const BotLoadRobotFleetGql = /*#__PURE__*/ gql`
    query LoadRobotFleet($first: Int = 10) {
  fleet(first: $first) {
    totalCount
    edges {
      cursor
      node {
        ...BotFull
      }
    }
  }
}
    ${BotFragBotFullGql}
${BotFragFrameDataGql}`;