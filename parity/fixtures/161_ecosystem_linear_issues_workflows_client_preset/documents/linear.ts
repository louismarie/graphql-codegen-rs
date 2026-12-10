import { graphql } from './gql';

export const WorkflowBadge = graphql(/* GraphQL */ `
  fragment WorkflowBadge on WorkflowState {
    id
    name
    color
    type
  }
`);

export const IssueRow = graphql(/* GraphQL */ `
  fragment IssueRow on Issue {
    id
    identifier
    title
    priority
    estimate
    state {
      ...WorkflowBadge
    }
    assignee {
      id
      displayName
    }
    labels {
      id
      name
      color
    }
  }
`);

export const BoardIssuesQuery = graphql(/* GraphQL */ `
  query GetBoardIssues($filter: IssueFilter, $first: Int = 50, $withComments: Boolean!) {
    issues(first: $first, filter: $filter) {
      pageInfo {
        hasNextPage
        endCursor
      }
      nodes {
        ...IssueRow
        comments(first: 5) @include(if: $withComments) {
          nodes {
            id
            body
            user {
              displayName
            }
          }
        }
      }
    }
    notifications(includeRead: false) {
      __typename
      ... on IssueNotification {
        id
        readAt
        issue {
          ...IssueRow
        }
      }
      ... on ProjectNotification {
        id
        projectName
        readAt
      }
    }
  }
`);

export const CreateIssueMutation = graphql(/* GraphQL */ `
  mutation CreateIssue($input: IssueCreateInput!) {
    issueCreate(input: $input) {
      success
      issue {
        ...IssueRow
      }
    }
  }
`);
