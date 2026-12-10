import { gql } from '@apollo/client';
export const GridFragMeterCardDoc = /*#__PURE__*/ gql`
    fragment MeterCard on SmartMeter {
  id
  substationCode
  serialNumber
  status
  currentKw
  lastReadingAt
}
    `;
export const GridDispatchGridCurtailmentDoc = /*#__PURE__*/ gql`
    mutation DispatchGridCurtailment($meterId: ID!, $targetKw: Decimal!) {
  dispatchCurtailment(meterId: $meterId, targetKw: $targetKw) {
    ...MeterCard
  }
}
    ${GridFragMeterCardDoc}`;
export const GridListSmartMetersDoc = /*#__PURE__*/ gql`
    query ListSmartMeters($first: Int = 50) {
  meters(first: $first) {
    totalCount
    pageInfo {
      hasNextPage
      endCursor
    }
    edges {
      cursor
      node {
        ...MeterCard
      }
    }
  }
}
    ${GridFragMeterCardDoc}`;
export const GridMeterHistoryDoc = /*#__PURE__*/ gql`
    query MeterHistory($meterId: ID!, $limit: Int = 24) {
  readings(meterId: $meterId, limit: $limit) {
    id
    kwh
    capturedAt
  }
}
    `;
export const GridLiveReadingDoc = /*#__PURE__*/ gql`
    subscription LiveReading($meterId: ID!) {
  liveMeterReading(meterId: $meterId) {
    id
    kwh
    capturedAt
  }
}
    `;