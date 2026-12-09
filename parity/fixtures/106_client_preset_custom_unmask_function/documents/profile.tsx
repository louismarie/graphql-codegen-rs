import { gql } from '../';
export const ProfileFrag = gql(`
  fragment ProfileCard on User {
    id
    name
    role
  }
`);
export const ProfileQuery = gql(`
  query LoadProfile($id: ID!) {
    user(id: $id) {
      ...ProfileCard
      email
    }
  }
`);
