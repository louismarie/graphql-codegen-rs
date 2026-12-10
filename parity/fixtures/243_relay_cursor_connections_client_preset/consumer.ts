import { graphql, useFragment, type FragmentType } from './index';
import { CursorPageInfoFragmentDoc } from './graphql';

export function readCursor(info: FragmentType<typeof CursorPageInfoFragmentDoc>) {
  const unmasked = useFragment(CursorPageInfoFragmentDoc, info);
  return { hasNext: unmasked.hasNextPage, end: unmasked.endCursor };
}

export const STAR = graphql(`
  mutation StarRepo($id: ID!) {
    starRepository(repositoryId: $id) {
      id
      stars
    }
  }
`);
