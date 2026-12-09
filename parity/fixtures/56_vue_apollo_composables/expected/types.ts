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

export type CreateProjectInput = {
  name: Scalars['String']['input'];
  status?: InputMaybe<ProjectStatus>;
};

export type Mutation = {
  __typename?: 'Mutation';
  createProject: Project;
};


export type MutationCreateProjectArgs = {
  input: CreateProjectInput;
};

export type Project = {
  __typename?: 'Project';
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: ProjectStatus;
  updatedAt: Scalars['DateTime']['output'];
};

export enum ProjectStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Draft = 'DRAFT'
}

export type Query = {
  __typename?: 'Query';
  health: Scalars['String']['output'];
  project?: Maybe<Project>;
  projects: Array<Project>;
};


export type QueryProjectArgs = {
  id: Scalars['ID']['input'];
};


export type QueryProjectsArgs = {
  status?: InputMaybe<ProjectStatus>;
};

export type Subscription = {
  __typename?: 'Subscription';
  projectUpdated: Project;
};


export type SubscriptionProjectUpdatedArgs = {
  projectId: Scalars['ID']['input'];
};
