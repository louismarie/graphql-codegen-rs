export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: string; output: string; }
  URI: { input: string; output: string; }
};

export type Actor = {
  avatarUrl: Scalars['URI']['output'];
  login: Scalars['String']['output'];
};

export type Closable = {
  closed: Scalars['Boolean']['output'];
  closedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type Comment = {
  author?: Maybe<Actor>;
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
};

export type CommitComment = Comment & Node & {
  __typename?: 'CommitComment';
  author?: Maybe<Actor>;
  body: Scalars['String']['output'];
  commitOid: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
};

export type CrossReferencedEvent = Node & {
  __typename?: 'CrossReferencedEvent';
  actor?: Maybe<Actor>;
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  source: SearchResultItem;
};

export type Issue = Closable & Labelable & Node & {
  __typename?: 'Issue';
  author?: Maybe<Actor>;
  body: Scalars['String']['output'];
  closed: Scalars['Boolean']['output'];
  closedAt?: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['ID']['output'];
  labels: LabelConnection;
  number: Scalars['Int']['output'];
  timelineItems: TimelineItemConnection;
  title: Scalars['String']['output'];
};


export type IssueLabelsArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type IssueTimelineItemsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type IssueComment = Comment & Node & {
  __typename?: 'IssueComment';
  author?: Maybe<Actor>;
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  minimized: Scalars['Boolean']['output'];
};

export type IssueConnection = {
  __typename?: 'IssueConnection';
  edges: Array<IssueEdge>;
  nodes: Array<Issue>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type IssueEdge = {
  __typename?: 'IssueEdge';
  cursor: Scalars['String']['output'];
  node: Issue;
};

export type Label = Node & {
  __typename?: 'Label';
  color: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export type LabelConnection = {
  __typename?: 'LabelConnection';
  edges: Array<LabelEdge>;
  nodes: Array<Label>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type LabelEdge = {
  __typename?: 'LabelEdge';
  cursor: Scalars['String']['output'];
  node: Label;
};

export type Labelable = {
  labels: LabelConnection;
};


export type LabelableLabelsArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type MergeMethod =
  | 'MERGE'
  | 'REBASE'
  | 'SQUASH';

export type MergePullRequestInput = {
  commitHeadline?: InputMaybe<Scalars['String']['input']>;
  mergeMethod?: InputMaybe<MergeMethod>;
  pullRequestId: Scalars['ID']['input'];
};

export type MergePullRequestPayload = {
  __typename?: 'MergePullRequestPayload';
  pullRequest?: Maybe<PullRequest>;
};

export type MergedEvent = Node & {
  __typename?: 'MergedEvent';
  actor?: Maybe<Actor>;
  commitOid: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  mergeRefName: Scalars['String']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  mergePullRequest?: Maybe<MergePullRequestPayload>;
};


export type MutationMergePullRequestArgs = {
  input: MergePullRequestInput;
};

export type Node = {
  id: Scalars['ID']['output'];
};

export type Organization = Actor & Node & {
  __typename?: 'Organization';
  avatarUrl: Scalars['URI']['output'];
  id: Scalars['ID']['output'];
  login: Scalars['String']['output'];
  verified: Scalars['Boolean']['output'];
};

export type PageInfo = {
  __typename?: 'PageInfo';
  endCursor?: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
  hasPreviousPage: Scalars['Boolean']['output'];
  startCursor?: Maybe<Scalars['String']['output']>;
};

export type PullRequest = Closable & Labelable & Node & {
  __typename?: 'PullRequest';
  additions: Scalars['Int']['output'];
  author?: Maybe<Actor>;
  body: Scalars['String']['output'];
  closed: Scalars['Boolean']['output'];
  closedAt?: Maybe<Scalars['DateTime']['output']>;
  deletions: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  labels: LabelConnection;
  mergedAt?: Maybe<Scalars['DateTime']['output']>;
  number: Scalars['Int']['output'];
  reviewDecision?: Maybe<ReviewDecision>;
  state: PullRequestState;
  timelineItems: TimelineItemConnection;
  title: Scalars['String']['output'];
};


export type PullRequestLabelsArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type PullRequestTimelineItemsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PullRequestConnection = {
  __typename?: 'PullRequestConnection';
  edges: Array<PullRequestEdge>;
  nodes: Array<PullRequest>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type PullRequestEdge = {
  __typename?: 'PullRequestEdge';
  cursor: Scalars['String']['output'];
  node: PullRequest;
};

export type PullRequestState =
  | 'CLOSED'
  | 'MERGED'
  | 'OPEN';

export type Query = {
  __typename?: 'Query';
  node?: Maybe<Node>;
  repository?: Maybe<Repository>;
  search: SearchResultItemConnection;
  viewer: User;
};


export type QueryNodeArgs = {
  id: Scalars['ID']['input'];
};


export type QueryRepositoryArgs = {
  name: Scalars['String']['input'];
  owner: Scalars['String']['input'];
};


export type QuerySearchArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  query: Scalars['String']['input'];
  type: SearchType;
};

export type Repository = Node & {
  __typename?: 'Repository';
  defaultBranch: Scalars['String']['output'];
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  isPrivate: Scalars['Boolean']['output'];
  issues: IssueConnection;
  nameWithOwner: Scalars['String']['output'];
  owner: Actor;
  pullRequests: PullRequestConnection;
  stargazerCount: Scalars['Int']['output'];
};


export type RepositoryIssuesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type RepositoryPullRequestsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  states?: InputMaybe<Array<PullRequestState>>;
};

export type RepositoryConnection = {
  __typename?: 'RepositoryConnection';
  edges: Array<RepositoryEdge>;
  nodes: Array<Repository>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type RepositoryEdge = {
  __typename?: 'RepositoryEdge';
  cursor: Scalars['String']['output'];
  node: Repository;
};

export type ReviewDecision =
  | 'APPROVED'
  | 'CHANGES_REQUESTED'
  | 'REVIEW_REQUIRED';

export type ReviewDismissedEvent = Node & {
  __typename?: 'ReviewDismissedEvent';
  actor?: Maybe<Actor>;
  createdAt: Scalars['DateTime']['output'];
  dismissalMessage?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
};

export type SearchResultItem = Issue | Organization | PullRequest | Repository | User;

export type SearchResultItemConnection = {
  __typename?: 'SearchResultItemConnection';
  edges: Array<SearchResultItemEdge>;
  issueCount: Scalars['Int']['output'];
  pageInfo: PageInfo;
  repositoryCount: Scalars['Int']['output'];
  userCount: Scalars['Int']['output'];
};

export type SearchResultItemEdge = {
  __typename?: 'SearchResultItemEdge';
  cursor: Scalars['String']['output'];
  node?: Maybe<SearchResultItem>;
};

export type SearchType =
  | 'ISSUE'
  | 'REPOSITORY'
  | 'USER';

export type TimelineItem = CommitComment | CrossReferencedEvent | IssueComment | MergedEvent | ReviewDismissedEvent;

export type TimelineItemConnection = {
  __typename?: 'TimelineItemConnection';
  edges: Array<TimelineItemEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type TimelineItemEdge = {
  __typename?: 'TimelineItemEdge';
  cursor: Scalars['String']['output'];
  node?: Maybe<TimelineItem>;
};

export type User = Actor & Node & {
  __typename?: 'User';
  avatarUrl: Scalars['URI']['output'];
  id: Scalars['ID']['output'];
  login: Scalars['String']['output'];
  name?: Maybe<Scalars['String']['output']>;
  repositories: RepositoryConnection;
};


export type UserRepositoriesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
};
