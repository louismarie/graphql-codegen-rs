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
  readonly id: Scalars['ID']['output'];
  readonly updatedAt: Scalars['DateTime']['output'];
};

export type Issue = Entity & {
  readonly __typename?: 'Issue';
  readonly assignee: Maybe<Member>;
  readonly id: Scalars['ID']['output'];
  readonly priority: Priority;
  readonly title: Scalars['String']['output'];
  readonly updatedAt: Scalars['DateTime']['output'];
};

export type Member = {
  readonly __typename?: 'Member';
  readonly displayName: Maybe<Scalars['String']['output']>;
  readonly handle: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
};

export enum Priority {
  High = 'HIGH',
  Low = 'LOW',
  Medium = 'MEDIUM',
  Urgent = 'URGENT'
}

export type PullRequest = Entity & {
  readonly __typename?: 'PullRequest';
  readonly author: Member;
  readonly id: Scalars['ID']['output'];
  readonly merged: Scalars['Boolean']['output'];
  readonly title: Scalars['String']['output'];
  readonly updatedAt: Scalars['DateTime']['output'];
};

export type Query = {
  readonly __typename?: 'Query';
  readonly issue: Maybe<Issue>;
  readonly workItems: ReadonlyArray<WorkItem>;
};


export type QueryIssueArgs = {
  id: Scalars['ID']['input'];
};


export type QueryWorkItemsArgs = {
  priority: InputMaybe<Priority>;
};

export type WorkItem = Issue | PullRequest;
