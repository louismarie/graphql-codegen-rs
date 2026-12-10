import gql from 'graphql-tag';
export const CardSummary = gql`
  query HolderCards($id: ID!) {
    accountHolder(id: $id) {
      id
      accounts { iban cards { id last4 frozen } }
    }
  }
`;
