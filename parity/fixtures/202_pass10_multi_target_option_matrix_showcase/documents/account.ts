import { graphql } from "../gql";

export const BillingFrag = graphql(`
  fragment AccountBilling on Account {
    billingEmail
    plan
  }
`);

export const AccountDashboardQuery = graphql(`
  query AccountDashboard($slug: String!) {
    account(slug: $slug) {
      id
      slug
      ...AccountBilling @defer(label: "billing")
      invoices(limit: 5) @stream(initialCount: 2) {
        id
        amountCents
      }
    }
  }
`);
