import { graphql } from '../gql';
export const AccFrag = graphql(/* GraphQL */ `fragment AccSummary on WorkspaceAccount { id slug tier createdAt }`);
export const GetAcc = graphql(/* GraphQL */ `
  query GetMigratedAccount($lookup: AccountLookupInput!) {
    account(lookup: $lookup) { ...AccSummary members(first: 25) { id displayName role } }
  }
`);
