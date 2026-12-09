/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type MergeMethod =
  | 'MERGE'
  | 'REBASE'
  | 'SQUASH';

export type MergePullRequestInput = {
  commitHeadline?: string | null | undefined;
  mergeMethod?: MergeMethod | null | undefined;
  pullRequestId: string | number;
};

export type PullRequestState =
  | 'CLOSED'
  | 'MERGED'
  | 'OPEN';

export type ReviewDecision =
  | 'APPROVED'
  | 'CHANGES_REQUESTED'
  | 'REVIEW_REQUIRED';

export type SearchType =
  | 'ISSUE'
  | 'REPOSITORY'
  | 'USER';

type ActorBrief_Organization_Fragment = { verified: boolean, login: string, avatarUrl: string };

type ActorBrief_User_Fragment = { login: string, avatarUrl: string };

export type ActorBriefFragment =
  | ActorBrief_Organization_Fragment
  | ActorBrief_User_Fragment
;

export type PageCursorFragment = { hasNextPage: boolean, endCursor: string | null };

export type ViewerDashboardQueryVariables = Exact<{
  first?: number | null | undefined;
}>;


export type ViewerDashboardQuery = { viewer: { id: string, login: string, name: string | null, repositories: { totalCount: number, pageInfo: { hasNextPage: boolean, endCursor: string | null }, edges: Array<{ cursor: string, node: { id: string, nameWithOwner: string, stargazerCount: number, defaultBranch: string, owner:
            | { verified: boolean, login: string, avatarUrl: string }
            | { login: string, avatarUrl: string }
           } }> } } };

export type GlobalSearchQueryVariables = Exact<{
  query: string;
  type: SearchType;
  first?: number | null | undefined;
  after?: string | null | undefined;
}>;


export type GlobalSearchQuery = { search: { repositoryCount: number, issueCount: number, userCount: number, pageInfo: { hasNextPage: boolean, endCursor: string | null }, edges: Array<{ cursor: string, node:
        | { __typename: 'Issue', id: string, number: number, title: string, closed: boolean }
        | { __typename: 'Organization', verified: boolean, login: string, avatarUrl: string }
        | { __typename: 'PullRequest', id: string, number: number, title: string, state: PullRequestState, reviewDecision: ReviewDecision | null, author:
            | { verified: boolean, login: string, avatarUrl: string }
            | { login: string, avatarUrl: string }
           | null }
        | { __typename: 'Repository', id: string, nameWithOwner: string, stargazerCount: number }
        | { __typename: 'User', login: string, avatarUrl: string }
       | null }> } };

export type PullRequestTimelineQueryVariables = Exact<{
  owner: string;
  name: string;
  first?: number | null | undefined;
}>;


export type PullRequestTimelineQuery = { repository: { id: string, pullRequests: { nodes: Array<{ id: string, number: number, title: string, additions: number, deletions: number, labels: { nodes: Array<{ name: string, color: string }> }, timelineItems: { edges: Array<{ node:
              | { __typename: 'CommitComment', id: string, body: string, createdAt: string, author:
                  | { verified: boolean, login: string, avatarUrl: string }
                  | { login: string, avatarUrl: string }
                 | null }
              | { __typename: 'CrossReferencedEvent', id: string, source:
                  | { __typename: 'Issue', number: number, title: string }
                  | { __typename: 'Organization' }
                  | { __typename: 'PullRequest', number: number, title: string }
                  | { __typename: 'Repository' }
                  | { __typename: 'User' }
                 }
              | { __typename: 'IssueComment', id: string, body: string, createdAt: string, author:
                  | { verified: boolean, login: string, avatarUrl: string }
                  | { login: string, avatarUrl: string }
                 | null }
              | { __typename: 'MergedEvent', id: string, commitOid: string, mergeRefName: string }
              | { __typename: 'ReviewDismissedEvent', id: string, dismissalMessage: string | null }
             | null }> } }> } } | null };

export type MergePrMutationVariables = Exact<{
  input: MergePullRequestInput;
}>;


export type MergePrMutation = { mergePullRequest: { pullRequest: { id: string, state: PullRequestState, mergedAt: string | null } | null } | null };
