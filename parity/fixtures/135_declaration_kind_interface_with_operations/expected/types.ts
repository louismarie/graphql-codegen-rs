export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export interface Scalars {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
}

export interface Node {
  readonly id: Scalars['ID']['output'];
}

export interface Project extends Node, Timestamped {
  readonly __typename?: 'Project';
  readonly createdAt: Scalars['String']['output'];
  readonly description: Maybe<Scalars['String']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly name: Scalars['String']['output'];
}

export interface ProjectFilter {
  readonly parent: InputMaybe<ProjectFilter>;
  readonly search: InputMaybe<Scalars['String']['input']>;
}

export interface Query {
  readonly __typename?: 'Query';
  readonly projects: ReadonlyArray<Project>;
}


export interface QueryProjectsArgs {
  filter: InputMaybe<ProjectFilter>;
}

export interface Timestamped {
  readonly createdAt: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
}
