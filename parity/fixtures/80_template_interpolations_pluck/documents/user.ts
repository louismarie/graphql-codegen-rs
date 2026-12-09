import gql from 'graphql-tag';

export const USER_FIELDS = gql`
  fragment UserFields on User {
    id
    name
  }
`;

export const GET_USER = gql`
  query GetUser($id: ID!) {
    user(id: $id) {
      ...UserFields
    }
  }
  ${USER_FIELDS}
`;

export const ONLY_INTERP = gql`${USER_FIELDS}`;

export const HASH_VIEWER = `#graphql
  query GetViewer {
    viewer {
      id
      email
    }
  }
`;
