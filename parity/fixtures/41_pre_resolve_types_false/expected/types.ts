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

export type Activity = Member | Task;

export type Member = Trackable & {
  __typename?: 'Member';
  email?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export enum Priority {
  High = 'HIGH',
  Low = 'LOW',
  Medium = 'MEDIUM'
}

export type Query = {
  __typename?: 'Query';
  activity: Array<Activity>;
  tasks: Array<Task>;
};


export type QueryTasksArgs = {
  filter?: InputMaybe<TaskFilter>;
};

export type Task = Trackable & {
  __typename?: 'Task';
  assignee?: Maybe<Member>;
  dueAt?: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['ID']['output'];
  priority: Priority;
  title: Scalars['String']['output'];
};

export type TaskFilter = {
  priority?: InputMaybe<Priority>;
  query?: InputMaybe<Scalars['String']['input']>;
};

export type Trackable = {
  id: Scalars['ID']['output'];
};
