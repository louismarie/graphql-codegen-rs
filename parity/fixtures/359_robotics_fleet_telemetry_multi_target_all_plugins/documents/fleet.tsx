import { graphql } from '../gql';
export const BotFrag = graphql(/* GraphQL */ `fragment BotBadge on AutonomousBot { id callsign role batteryPct }`);
export const FleetQ = graphql(/* GraphQL */ `
  query QueryFleet($first: Int = 20) {
    fleet(first: $first) { totalCount pageInfo { hasNextPage endCursor } edges { cursor node { ...BotBadge frames(limit: 5) { id batteryPct speedMps recordedAt } } } }
  }
`);
