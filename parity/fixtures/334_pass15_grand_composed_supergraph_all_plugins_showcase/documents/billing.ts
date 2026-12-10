import { graphql } from '../gql';
export const ApplyCreditMutation = graphql(`
  mutation ApplyWorkspaceCredit($target: CreditTargetInput!, $amount: Money!) {
    applyCredit(target: $target, amount: $amount) {
      id
      slug
      monthlySpend
    }
  }
`);
