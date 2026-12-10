import { graphql } from '../gql';
export const LOOKUP = graphql(/* GraphQL */ `
  query FindCustomerTs($by: LookupCustomerInput!) {
    customer(by: $by) {
      id
      email
      name
    }
  }
`);
