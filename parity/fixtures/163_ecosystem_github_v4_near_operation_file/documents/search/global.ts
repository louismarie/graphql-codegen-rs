export const GLOBAL_SEARCH = /* GraphQL */ `
  query SearchGitHub($q: String!, $first: Int = 15) {
    search(query: $q, first: $first) {
      issueCount
      repositoryCount
      pageInfo {
        ...RelayPageInfo
      }
      edges {
        cursor
        node {
          __typename
          ... on Repository {
            id
            nameWithOwner
          }
          ... on Issue {
            id
            title
            state
          }
          ... on PullRequest {
            id
            title
            mergeable
          }
        }
      }
    }
  }
` as const;
