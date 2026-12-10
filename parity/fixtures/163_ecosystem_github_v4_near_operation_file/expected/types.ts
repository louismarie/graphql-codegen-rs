export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** GitHub GraphQL v4 style Relay schema. */
  DateTime: { input: string; output: string; }
  URI: { input: string; output: string; }
};

export type Actor = {
  avatarUrl: Scalars['URI']['output'];
  login: Scalars['String']['output'];
  url: Scalars['URI']['output'];
};


export type ActorAvatarUrlArgs = {
  size?: InputMaybe<Scalars['Int']['input']>;
};

export type AddCommentInput = {
  body: Scalars['String']['input'];
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  subjectId: Scalars['ID']['input'];
};

export type AddCommentPayload = {
  __typename?: 'AddCommentPayload';
  clientMutationId?: Maybe<Scalars['String']['output']>;
  commentEdge?: Maybe<IssueCommentEdge>;
};

export type Bot = Actor & Node & {
  __typename?: 'Bot';
  avatarUrl: Scalars['URI']['output'];
  id: Scalars['ID']['output'];
  login: Scalars['String']['output'];
  url: Scalars['URI']['output'];
};


export type BotAvatarUrlArgs = {
  size?: InputMaybe<Scalars['Int']['input']>;
};

export type Comment = {
  author?: Maybe<Actor>;
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
};

export type Issue = Node & Reactable & {
  __typename?: 'Issue';
  author?: Maybe<Actor>;
  body: Scalars['String']['output'];
  comments: IssueCommentConnection;
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  labels: Array<Label>;
  number: Scalars['Int']['output'];
  reactionCount: Scalars['Int']['output'];
  state: IssueState;
  title: Scalars['String']['output'];
};


export type IssueCommentsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type IssueLabelsArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type IssueComment = Comment & Node & Reactable & {
  __typename?: 'IssueComment';
  author?: Maybe<Actor>;
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  reactionCount: Scalars['Int']['output'];
};

export type IssueCommentConnection = {
  __typename?: 'IssueCommentConnection';
  edges?: Maybe<Array<Maybe<IssueCommentEdge>>>;
  nodes?: Maybe<Array<Maybe<IssueComment>>>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type IssueCommentEdge = {
  __typename?: 'IssueCommentEdge';
  cursor: Scalars['String']['output'];
  node?: Maybe<IssueComment>;
};

export type IssueConnection = {
  __typename?: 'IssueConnection';
  edges?: Maybe<Array<Maybe<IssueEdge>>>;
  nodes?: Maybe<Array<Maybe<Issue>>>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type IssueEdge = {
  __typename?: 'IssueEdge';
  cursor: Scalars['String']['output'];
  node?: Maybe<Issue>;
};

export type IssueFilters = {
  assignee?: InputMaybe<Scalars['String']['input']>;
  createdBy?: InputMaybe<Scalars['String']['input']>;
  labels?: InputMaybe<Array<Scalars['String']['input']>>;
  since?: InputMaybe<Scalars['DateTime']['input']>;
  states?: InputMaybe<Array<IssueState>>;
};

export type IssueOrPullRequest = Issue | PullRequest;

export enum IssueState {
  Closed = 'CLOSED',
  Open = 'OPEN'
}

export type Label = Node & {
  __typename?: 'Label';
  color: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export enum MergeableState {
  Conflicting = 'CONFLICTING',
  Mergeable = 'MERGEABLE',
  Unknown = 'UNKNOWN'
}

export type Mutation = {
  __typename?: 'Mutation';
  addComment?: Maybe<AddCommentPayload>;
};


export type MutationAddCommentArgs = {
  input: AddCommentInput;
};

export type Node = {
  id: Scalars['ID']['output'];
};

export enum OrderDirection {
  Asc = 'ASC',
  Desc = 'DESC'
}

export type PageInfo = {
  __typename?: 'PageInfo';
  endCursor?: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
  hasPreviousPage: Scalars['Boolean']['output'];
  startCursor?: Maybe<Scalars['String']['output']>;
};

export type PullRequest = Node & Reactable & {
  __typename?: 'PullRequest';
  additions: Scalars['Int']['output'];
  author?: Maybe<Actor>;
  body: Scalars['String']['output'];
  comments: IssueCommentConnection;
  createdAt: Scalars['DateTime']['output'];
  deletions: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  isDraft: Scalars['Boolean']['output'];
  mergeable: MergeableState;
  number: Scalars['Int']['output'];
  reactionCount: Scalars['Int']['output'];
  state: PullRequestState;
  title: Scalars['String']['output'];
};


export type PullRequestCommentsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
};

export enum PullRequestState {
  Closed = 'CLOSED',
  Merged = 'MERGED',
  Open = 'OPEN'
}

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
};

export type Reactable = {
  reactionCount: Scalars['Int']['output'];
};

export enum ReactionContent {
  Heart = 'HEART',
  Hooray = 'HOORAY',
  Laugh = 'LAUGH',
  Rocket = 'ROCKET',
  ThumbsDown = 'THUMBS_DOWN',
  ThumbsUp = 'THUMBS_UP'
}

export type Repository = Node & {
  __typename?: 'Repository';
  description?: Maybe<Scalars['String']['output']>;
  forkCount: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  isPrivate: Scalars['Boolean']['output'];
  issue?: Maybe<Issue>;
  issueOrPullRequest?: Maybe<IssueOrPullRequest>;
  issues: IssueConnection;
  name: Scalars['String']['output'];
  nameWithOwner: Scalars['String']['output'];
  owner: Actor;
  pullRequest?: Maybe<PullRequest>;
  stargazerCount: Scalars['Int']['output'];
};


export type RepositoryIssueArgs = {
  number: Scalars['Int']['input'];
};


export type RepositoryIssueOrPullRequestArgs = {
  number: Scalars['Int']['input'];
};


export type RepositoryIssuesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filterBy?: InputMaybe<IssueFilters>;
  first?: InputMaybe<Scalars['Int']['input']>;
  states?: InputMaybe<Array<IssueState>>;
};


export type RepositoryPullRequestArgs = {
  number: Scalars['Int']['input'];
};

export type RepositoryConnection = {
  __typename?: 'RepositoryConnection';
  edges?: Maybe<Array<Maybe<RepositoryEdge>>>;
  nodes?: Maybe<Array<Maybe<Repository>>>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type RepositoryEdge = {
  __typename?: 'RepositoryEdge';
  cursor: Scalars['String']['output'];
  node?: Maybe<Repository>;
};

export type RepositoryOrder = {
  direction: OrderDirection;
  field: RepositoryOrderField;
};

export enum RepositoryOrderField {
  CreatedAt = 'CREATED_AT',
  Name = 'NAME',
  Stargazers = 'STARGAZERS',
  UpdatedAt = 'UPDATED_AT'
}

export type SearchResultItem = Issue | PullRequest | Repository | User;

export type SearchResultItemConnection = {
  __typename?: 'SearchResultItemConnection';
  edges?: Maybe<Array<Maybe<SearchResultItemEdge>>>;
  issueCount: Scalars['Int']['output'];
  pageInfo: PageInfo;
  repositoryCount: Scalars['Int']['output'];
};

export type SearchResultItemEdge = {
  __typename?: 'SearchResultItemEdge';
  cursor: Scalars['String']['output'];
  node?: Maybe<SearchResultItem>;
};

export type User = Actor & Node & {
  __typename?: 'User';
  avatarUrl: Scalars['URI']['output'];
  bio?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  login: Scalars['String']['output'];
  name?: Maybe<Scalars['String']['output']>;
  repositories: RepositoryConnection;
  url: Scalars['URI']['output'];
};


export type UserAvatarUrlArgs = {
  size?: InputMaybe<Scalars['Int']['input']>;
};


export type UserRepositoriesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<RepositoryOrder>;
};
