const OrderQuery = gql(`
  query ViewOrder($id: ID!) {
    order(id: $id) {
      id
      status
      buyer {
        ...VueUserBadge
      }
    }
  }
`);
