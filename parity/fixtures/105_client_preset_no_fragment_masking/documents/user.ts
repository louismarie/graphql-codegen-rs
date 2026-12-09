import { gql } from '../';
export const UserFrag = gql(`
  fragment UserSummary on User {
    id
    name
    role
  }
`);
export const GetUser = gql(`
  query GetUser($id: ID!) {
    user(id: $id) {
      ...UserSummary
      email
    }
  }
`);
