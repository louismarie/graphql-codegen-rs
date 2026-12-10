import { gql } from '@apollo/client';
export const DeskFragFillSummaryDoc = /*#__PURE__*/ gql`
    fragment FillSummary on TradeFill {
  id
  symbol
  side
  quantity
  fillPrice
  executedAt
}
    `;
export const DeskSubmitDeskOrderDoc = /*#__PURE__*/ gql`
    mutation SubmitDeskOrder($symbol: String!, $side: Side!, $quantity: Decimal!, $pricing: OrderPriceInput!) {
  submitOrder(
    symbol: $symbol
    side: $side
    quantity: $quantity
    pricing: $pricing
  ) {
    ...FillSummary
  }
}
    ${DeskFragFillSummaryDoc}`;
export const DeskListDeskFillsDoc = /*#__PURE__*/ gql`
    query ListDeskFills($symbol: String!, $first: Int = 50) {
  fills(symbol: $symbol, first: $first) {
    totalCount
    pageInfo {
      hasNextPage
      endCursor
    }
    edges {
      cursor
      node {
        ...FillSummary
      }
    }
  }
}
    ${DeskFragFillSummaryDoc}`;
export const DeskWatchMarketTapeDoc = /*#__PURE__*/ gql`
    subscription WatchMarketTape($symbol: String!) {
  tape(symbol: $symbol) {
    ...FillSummary
  }
}
    ${DeskFragFillSummaryDoc}`;