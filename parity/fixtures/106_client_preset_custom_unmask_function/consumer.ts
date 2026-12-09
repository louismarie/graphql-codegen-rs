import { gql, getFragmentData, type FragmentType } from './index';
import { ProfileCardFragmentDoc, type LoadProfileQuery } from './graphql';

export const q = gql(`
  query LoadProfile($id: ID!) {
    user(id: $id) {
      ...ProfileCard
      email
    }
  }
`);

export function unwrap(card: FragmentType<typeof ProfileCardFragmentDoc>): string {
  const data = getFragmentData(ProfileCardFragmentDoc, card);
  return data.name;
}

export function fromQuery(res: LoadProfileQuery): string | null {
  return res.user ? unwrap(res.user) : null;
}
