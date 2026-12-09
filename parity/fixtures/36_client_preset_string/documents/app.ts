import { graphql } from "./gql";

export const UserSummaryFragment = graphql(`
  fragment UserSummary on User {
    id
    name
    role
  }
`);

export const GetUserDocumentQuery = graphql(`
  query GetUser($id: ID!) {
    user(id: $id) {
      ...UserSummary
      createdAt
    }
  }
`);

export const ListUsersDocumentQuery = graphql(`
  query ListUsers($role: Role) {
    users(role: $role) {
      ...UserSummary
    }
  }
`);
