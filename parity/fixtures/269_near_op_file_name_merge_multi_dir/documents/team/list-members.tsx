import { gql } from 'graphql-tag';
export const LIST_MEMBERS = gql`
  query ListMembers {
    members {
      ...MemberHandle
    }
  }
`;
