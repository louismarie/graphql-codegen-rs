import { gql } from 'graphql-tag';

export const ACCOUNT_FRAG = gql`
  fragment AccountPublic on Account {
    id
    email
    createdAt
  }
`;

export const FIND_ACCOUNT = gql`
  query FindAccount($lookup: AccountLookupInput!) {
    account(lookup: $lookup) {
      ...AccountPublic
    }
  }
`;
