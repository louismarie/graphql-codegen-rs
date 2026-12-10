import { gql } from 'graphql-tag';

export const SERIES_QUERY = gql`
  query LoadSeries($since: DateTime!) {
    series(since: $since) {
      __typename
      id
      name
      ... on CounterSeries {
        total
        recordedAt
      }
      ... on GaugeSeries {
        current
        recordedAt
      }
    }
  }
`;
