import gql from "graphql-tag";
export const LIST_MEMBERS = gql`
  query ListMembersPage {
    members {
      id
      email
      profile {
        ...ProfileBits
      }
    }
  }
`;
