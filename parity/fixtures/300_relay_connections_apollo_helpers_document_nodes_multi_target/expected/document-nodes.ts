import { gql } from '@apollo/client';
export const RepoFieldsFrag = gql`
    fragment RepoFields on Repository {
  id
  name
  createdAt
}
    `;
export const ListReposGql = gql`
    query ListRepos($first: Int!, $after: String) {
  repositories(first: $first, after: $after) {
    totalCount
    pageInfo {
      hasNextPage
      endCursor
    }
    edges {
      cursor
      node {
        ...RepoFields
      }
    }
  }
}
    ${RepoFieldsFrag}`;