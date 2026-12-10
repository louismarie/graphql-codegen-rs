import { graphql } from '../gql';
export const FillFrag = graphql(/* GraphQL */ `fragment FillSummary on TradeFill { id symbol side quantity fillPrice executedAt }`);
export const ListFills = graphql(/* GraphQL */ `
  query ListDeskFills($symbol: String!, $first: Int = 50) {
    fills(symbol: $symbol, first: $first) { totalCount pageInfo { hasNextPage endCursor } edges { cursor node { ...FillSummary } } }
  }
`);
