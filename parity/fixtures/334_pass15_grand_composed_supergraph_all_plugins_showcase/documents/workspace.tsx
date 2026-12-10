import { graphql } from '../gql';

export const WorkspaceCardFrag = graphql(/* GraphQL */ `
  fragment WorkspaceCard on Workspace {
    id
    slug
    name
    plan
    monthlySpend
  }
`);

export const LoadWorkspace = graphql(/* GraphQL */ `
  query LoadWorkspace($id: ID!) {
    workspace(id: $id) {
      ...WorkspaceCard
      ... @defer(label: "projects") {
        projects { id key title }
      }
      recentEvents(limit: 5) @stream(initialCount: 2) {
        id
        action
        actor
        occurredAt
      }
    }
  }
`);
