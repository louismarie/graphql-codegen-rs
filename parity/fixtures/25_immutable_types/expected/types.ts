export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  CustomTag: { input: unknown; output: unknown; }
  DateTime: { input: string; output: string; }
  UUID: { input: string; output: string; }
};

export type Query = {
  readonly __typename?: 'Query';
  readonly task?: Maybe<Task>;
  readonly tasks: ReadonlyArray<Task>;
};


export type QueryTaskArgs = {
  filter?: InputMaybe<TaskFilter>;
  id: Scalars['ID']['input'];
};


export type QueryTasksArgs = {
  filter?: InputMaybe<TaskFilter>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
};

export type Task = {
  readonly __typename?: 'Task';
  readonly comments: ReadonlyArray<Scalars['String']['output']>;
  readonly createdAt: Scalars['DateTime']['output'];
  readonly id: Scalars['ID']['output'];
  readonly notes?: Maybe<Scalars['String']['output']>;
  readonly status: TaskStatus;
  readonly tags?: Maybe<ReadonlyArray<Scalars['String']['output']>>;
  readonly title: Scalars['String']['output'];
};


export type TaskCommentsArgs = {
  cursor?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  requiredFlag: Scalars['Boolean']['input'];
};

export type TaskFilter = {
  readonly priority?: Scalars['Int']['input'];
  readonly requiredId: Scalars['ID']['input'];
  readonly search?: InputMaybe<Scalars['String']['input']>;
  readonly status?: InputMaybe<TaskStatus>;
  readonly tags?: InputMaybe<ReadonlyArray<Scalars['String']['input']>>;
};

export enum TaskStatus {
  /**
   * Completed
   * @deprecated Use ARCHIVED
   */
  Done = 'DONE',
  /** Work in progress */
  InProgress = 'IN_PROGRESS',
  /** Task is queued */
  Open = 'OPEN'
}
