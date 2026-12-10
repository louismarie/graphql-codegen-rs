import gql from 'graphql-tag';

export const GET_ACCOUNT = gql`
  query GetClearingAccount($id: ID!) {
    account(id: $id) {
      ...AccountBrief
    }
  }
`;
