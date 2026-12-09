const Search = graphql(`
  query GlobalSearch($q: String!) {
    search(q: $q) {
      __typename
      ... on User {
        name
        id
      }
      ... on Order {
        totalCents
        id
      }
    }
  }
`);
