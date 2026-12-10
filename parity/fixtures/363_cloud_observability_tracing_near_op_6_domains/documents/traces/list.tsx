import { gql } from '@apollo/client'; export const Q1 = gql`query ListServiceTraces($svc: String!) { traces(serviceName: $svc, limit: 25) { ...TraceCore } }`;
