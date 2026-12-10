import { gql } from '@apollo/client';
export const SgFragWorkspaceCardDoc = /*#__PURE__*/ gql`
    fragment WorkspaceCard on Workspace {
  id
  slug
  name
  plan
  monthlySpend
}
    `;
export const SgListWorkspacesDoc = /*#__PURE__*/ gql`
    query ListWorkspaces($first: Int = 20, $after: String) {
  workspaces(first: $first, after: $after) {
    totalCount
    pageInfo {
      hasNextPage
      endCursor
    }
    edges {
      cursor
      node {
        ...WorkspaceCard
      }
    }
  }
}
    ${SgFragWorkspaceCardDoc}`;
export const SgApplyWorkspaceCreditDoc = /*#__PURE__*/ gql`
    mutation ApplyWorkspaceCredit($target: CreditTargetInput!, $amount: Money!) {
  applyCredit(target: $target, amount: $amount) {
    id
    slug
    monthlySpend
  }
}
    `;
export const SgWatchWorkspaceEventsDoc = /*#__PURE__*/ gql`
    subscription WatchWorkspaceEvents($workspaceId: ID!) {
  workspaceEvents(workspaceId: $workspaceId) {
    id
    action
    actor
    occurredAt
  }
}
    `;
export const SgLoadWorkspaceDoc = /*#__PURE__*/ gql`
    query LoadWorkspace($id: ID!) {
  workspace(id: $id) {
    ...WorkspaceCard
    ... @defer(label: "projects") {
      projects {
        id
        key
        title
      }
    }
    recentEvents(limit: 5) @stream(initialCount: 2) {
      id
      action
      actor
      occurredAt
    }
  }
}
    ${SgFragWorkspaceCardDoc}`;