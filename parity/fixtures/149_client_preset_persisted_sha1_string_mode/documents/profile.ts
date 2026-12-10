import { graphql } from './gql';

export const ProfileChip = graphql(/* GraphQL */ `
  fragment ProfileChip on Profile {
    id
    displayName
  }
`);

export const GetProfile = graphql(/* GraphQL */ `
  query GetProfile($id: ID!) {
    profile(id: $id) {
      ...ProfileChip
      bio
    }
  }
`);
