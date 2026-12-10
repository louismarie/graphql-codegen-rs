import { gql } from 'graphql-tag';

export const ACTIVITY_FEED = gql`
  query ActivityFeed($since: DateTime!) {
    activity(since: $since) {
      __typename
      ... on Workspace {
        ...WorkspaceSummary
      }
      ... on Deployment {
        id
        commitSha
        createdAt
      }
    }
  }
`;

export const RENAME_WORKSPACE = gql`
  mutation RenameWorkspace($id: ID!, $name: String!) {
    renameWorkspace(id: $id, name: $name) {
      ...WorkspaceSummary
    }
  }
`;

export const DEPLOYMENT_SUB = gql`
  subscription WatchDeployments($workspaceId: ID!) {
    deploymentEvents(workspaceId: $workspaceId) {
      id
      workspaceId
      commitSha
      createdAt
    }
  }
`;
