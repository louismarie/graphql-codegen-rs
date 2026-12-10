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
};

export type Entity = {
  id: Scalars['ID']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type Issue = Entity & {
  __typename?: 'Issue';
  assignee?: Maybe<Member>;
  id: Scalars['ID']['output'];
  priority: Priority;
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type Member = {
  __typename?: 'Member';
  displayName?: Maybe<Scalars['String']['output']>;
  handle: Scalars['String']['output'];
  id: Scalars['ID']['output'];
};

export enum Priority {
  High = 'HIGH',
  Low = 'LOW',
  Medium = 'MEDIUM',
  Urgent = 'URGENT'
}

export type PullRequest = Entity & {
  __typename?: 'PullRequest';
  author: Member;
  id: Scalars['ID']['output'];
  merged: Scalars['Boolean']['output'];
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type Query = {
  __typename?: 'Query';
  issue?: Maybe<Issue>;
  workItems: Array<WorkItem>;
};


export type QueryIssueArgs = {
  id: Scalars['ID']['input'];
};


export type QueryWorkItemsArgs = {
  priority?: InputMaybe<Priority>;
};

export type WorkItem = Issue | PullRequest;
