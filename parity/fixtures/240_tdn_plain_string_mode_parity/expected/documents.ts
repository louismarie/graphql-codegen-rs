/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Priority =
  | 'HIGH'
  | 'LOW'
  | 'MEDIUM'
  | 'URGENT';

export type MemberBadgeFragment = { id: string, handle: string, displayName: string | null };

type EntityStamp_Issue_Fragment = { id: string, updatedAt: string };

type EntityStamp_PullRequest_Fragment = { id: string, updatedAt: string };

export type EntityStampFragment =
  | EntityStamp_Issue_Fragment
  | EntityStamp_PullRequest_Fragment
;

export type IssueDetailsFragment = { title: string, priority: Priority, id: string, updatedAt: string, assignee: { id: string, handle: string, displayName: string | null } | null };

export type PullRequestDetailsFragment = { title: string, merged: boolean, id: string, updatedAt: string, author: { id: string, handle: string, displayName: string | null } };

export type ListWorkItemsQueryVariables = Exact<{
  priority?: Priority | null | undefined;
}>;


export type ListWorkItemsQuery = { workItems: Array<
    | { __typename: 'Issue', title: string, priority: Priority, id: string, updatedAt: string, assignee: { id: string, handle: string, displayName: string | null } | null }
    | { __typename: 'PullRequest', title: string, merged: boolean, id: string, updatedAt: string, author: { id: string, handle: string, displayName: string | null } }
  > };

export type GetIssueQueryVariables = Exact<{
  id: string | number;
}>;


export type GetIssueQuery = { issue: { title: string, priority: Priority, id: string, updatedAt: string, assignee: { id: string, handle: string, displayName: string | null } | null } | null };

export const EntityStampFragmentDoc = `
    fragment EntityStamp on Entity {
  id
  updatedAt
}
    `;
export const MemberBadgeFragmentDoc = `
    fragment MemberBadge on Member {
  id
  handle
  displayName
}
    `;
export const IssueDetailsFragmentDoc = `
    fragment IssueDetails on Issue {
  ...EntityStamp
  title
  priority
  assignee {
    ...MemberBadge
  }
}
    fragment MemberBadge on Member {
  id
  handle
  displayName
}
fragment EntityStamp on Entity {
  id
  updatedAt
}`;
export const PullRequestDetailsFragmentDoc = `
    fragment PullRequestDetails on PullRequest {
  ...EntityStamp
  title
  merged
  author {
    ...MemberBadge
  }
}
    fragment MemberBadge on Member {
  id
  handle
  displayName
}
fragment EntityStamp on Entity {
  id
  updatedAt
}`;
export const ListWorkItemsDocument = `
    query ListWorkItems($priority: Priority) {
  workItems(priority: $priority) {
    __typename
    ...IssueDetails
    ...PullRequestDetails
  }
}
    fragment MemberBadge on Member {
  id
  handle
  displayName
}
fragment EntityStamp on Entity {
  id
  updatedAt
}
fragment IssueDetails on Issue {
  ...EntityStamp
  title
  priority
  assignee {
    ...MemberBadge
  }
}
fragment PullRequestDetails on PullRequest {
  ...EntityStamp
  title
  merged
  author {
    ...MemberBadge
  }
}`;
export const GetIssueDocument = `
    query GetIssue($id: ID!) {
  issue(id: $id) {
    ...IssueDetails
  }
}
    fragment MemberBadge on Member {
  id
  handle
  displayName
}
fragment EntityStamp on Entity {
  id
  updatedAt
}
fragment IssueDetails on Issue {
  ...EntityStamp
  title
  priority
  assignee {
    ...MemberBadge
  }
}`;