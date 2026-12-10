import { graphql } from './gql';

export const AccountCard = graphql(/* GraphQL */ `
  fragment AccountCard on Account {
    id
    email
    plan
  }
`);

export const GetAccount = graphql(/* GraphQL */ `
  query GetAccount($id: ID!) {
    account(id: $id) {
      ...AccountCard
      createdAt
    }
  }
`);

export const UpgradeAccount = graphql(/* GraphQL */ `
  mutation UpgradeAccount($id: ID!, $plan: PlanTier!) {
    upgradeAccount(id: $id, plan: $plan) {
      ...AccountCard
    }
  }
`);
