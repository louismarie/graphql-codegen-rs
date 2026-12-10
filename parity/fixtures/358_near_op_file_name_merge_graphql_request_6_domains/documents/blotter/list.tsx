import { gql } from '@apollo/client'; export const Q1 = gql`query BlotterFills($symbol: String!) { fills(symbol: $symbol, first: 50) { totalCount edges { cursor node { ...FillRow } } } }`;
