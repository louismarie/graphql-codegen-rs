import { graphql, useMediaFragment } from './index';
export const q = graphql(`
  query GetMediaItem($id: ID!) {
    media(id: $id) {
      ...MediaTile
      ... on Film { runtimeMinutes }
      ... on Series { seasons }
    }
  }
`);
export const unmask = useMediaFragment;
