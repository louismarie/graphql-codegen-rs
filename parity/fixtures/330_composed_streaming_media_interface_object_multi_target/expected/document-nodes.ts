import { gql } from '@apollo/client';
export const MediaPlayback = /*#__PURE__*/ gql`
    fragment MediaPlayback on Media {
  id
  title
  streamUrl
  hdr10Supported
  matchScore
  watchCount
}
    `;
export const WatchCatalog = /*#__PURE__*/ gql`
    query WatchCatalog($limit: Int = 5) {
  featuredCatalog(limit: $limit) {
    ...MediaPlayback
    ... on Film {
      runtimeMinutes
    }
    ... on Series {
      seasons
    }
  }
}
    ${MediaPlayback}`;
export const ViewerWatchlist = /*#__PURE__*/ gql`
    query ViewerWatchlist($id: ID!) {
  viewer(id: $id) {
    id
    username
    watchlist {
      ...MediaPlayback
    }
  }
}
    ${MediaPlayback}`;