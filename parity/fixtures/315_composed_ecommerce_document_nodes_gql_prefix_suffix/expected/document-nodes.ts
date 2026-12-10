import { gql } from '@apollo/client';
export const PartReviewRowFrag = /*#__PURE__*/ gql`
    fragment ReviewRow on Review {
  id
  rating
  body
  author {
    id
    displayName
  }
}
    `;
export const ShopLatestReviewsDoc = /*#__PURE__*/ gql`
    query LatestReviews($limit: Int = 5) {
  recentReviews(limit: $limit) {
    ...ReviewRow
    product {
      sku
      title
      listPrice
    }
  }
}
    ${PartReviewRowFrag}`;