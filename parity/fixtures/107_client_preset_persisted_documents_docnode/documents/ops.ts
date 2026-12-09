const BaseFrag = graphql(`
  fragment UserCore on User {
    name
    id
  }
`);
const FullFrag = graphql(`
  fragment UserWithRole on User {
    role
    ...UserCore
  }
`);
const GetUserAndOrder = graphql(`
  query GetUserAndOrder($orderId: ID!, $userId: ID!) {
    order(id: $orderId) {
      totalCents
      status
      buyer {
        ...UserWithRole
      }
    }
    user(id: $userId) {
      email
      ...UserCore
    }
  }
`);
const MutateSeq = graphql(`
  mutation UpdateBoth($userId: ID!, $name: String!, $orderId: ID!) {
    updateUserName(id: $userId, name: $name) {
      name
      id
    }
    markOrderPaid(id: $orderId) {
      status
      id
    }
  }
`);
