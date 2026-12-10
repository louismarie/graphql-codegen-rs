import { graphql } from '../gql';
export const MeterFrag = graphql(/* GraphQL */ `fragment MeterCard on SmartMeter { id substationCode serialNumber status currentKw lastReadingAt }`);
export const ListMeters = graphql(/* GraphQL */ `
  query ListSmartMeters($first: Int = 50) {
    meters(first: $first) { totalCount pageInfo { hasNextPage endCursor } edges { cursor node { ...MeterCard } } }
  }
`);
