import { graphql } from './gql';

export const PageInfoFragment = graphql(/* GraphQL */ `
  fragment RelayPageInfo on PageInfo {
    hasNextPage
    endCursor
  }
`);

export const ActorBadgeFragment = graphql(/* GraphQL */ `
  fragment ActorBadge on Actor {
    login
    avatarUrl(size: 64)
    url
    ... on User {
      id
      name
    }
    ... on Bot {
      id
    }
  }
`);

export const RepoSummaryFragment = graphql(/* GraphQL */ `
  fragment RepoSummary on Repository {
    id
    nameWithOwner
    description
    stargazerCount
    forkCount
    owner {
      ...ActorBadge
    }
  }
`);

export const GlobalSearchQuery = graphql(/* GraphQL */ `
  query GitHubGlobalSearch($q: String!, $first: Int = 25, $after: String) {
    search(query: $q, first: $first, after: $after) {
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
            ...RepoSummary
          }
          ... on Issue {
            id
            number
            title
            issueState: state
            author {
              ...ActorBadge
            }
          }
          ... on PullRequest {
            id
            number
            title
            prState: state
            mergeable
            additions
            deletions
            author {
              ...ActorBadge
            }
          }
          ... on User {
            ...ActorBadge
            bio
          }
        }
      }
    }
  }
`);

export const RepoIssuesQuery = graphql(/* GraphQL */ `
  query GetRepoIssues($owner: String!, $name: String!, $filter: IssueFilters) {
    repository(owner: $owner, name: $name) {
      ...RepoSummary
      issues(first: 20, filterBy: $filter) {
        totalCount
        pageInfo {
          ...RelayPageInfo
        }
        nodes {
          id
          number
          title
          state
          labels(first: 5) {
            id
            name
            color
          }
          comments(first: 5) {
            totalCount
            nodes {
              id
              body
              createdAt
              author {
                ...ActorBadge
              }
            }
          }
        }
      }
    }
  }
`);
