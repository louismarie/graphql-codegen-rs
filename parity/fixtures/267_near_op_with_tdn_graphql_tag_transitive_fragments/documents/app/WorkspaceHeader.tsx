import { gql } from 'graphql-tag';
export const GET_WORKSPACE = gql`
  query GetWorkspace($id: ID!) {
    workspace(id: $id) {
      ...WorkspaceFull
    }
  }
`;
