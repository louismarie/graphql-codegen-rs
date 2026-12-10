import { graphql } from '../gql';
export const MediaTileFrag = graphql(`
  fragment MediaTile on Media {
    id
    title
    streamUrl
    matchScore
    watchCount
  }
`);
export const GetMediaItem = graphql(`
  query GetMediaItem($id: ID!) {
    media(id: $id) {
      ...MediaTile
      ... on Film { runtimeMinutes }
      ... on Series { seasons }
    }
  }
`);
