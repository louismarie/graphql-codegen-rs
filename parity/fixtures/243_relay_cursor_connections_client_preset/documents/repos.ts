import { graphql } from '../gql';

export const REPOS_QUERY = graphql(/* GraphQL */ `
  query SearchRepositories($first: Int = 20, $after: String, $query: String) {
    repositories(first: $first, after: $after, query: $query) {
      totalCount
      pageInfo {
        ...CursorPageInfo
      }
      edges {
        cursor
        node {
          id
          nameWithOwner
          stars
          updatedAt
          releases(first: 5) {
            totalCount
            edges {
              ...ReleaseEdgeCard
            }
          }
        }
      }
    }
  }
`);
