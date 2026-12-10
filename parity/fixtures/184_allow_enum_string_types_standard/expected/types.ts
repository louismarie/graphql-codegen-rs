export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type Document = Resource & {
  __typename?: 'Document';
  id: Scalars['ID']['output'];
  ownerRole?: Maybe<Role | `${Role}`>;
  title: Scalars['String']['output'];
  visibility: Visibility | `${Visibility}`;
};

export type DocumentInput = {
  allowedRoles: Array<Role | `${Role}`>;
  title: Scalars['String']['input'];
  visibility: Visibility | `${Visibility}`;
};

export type Query = {
  __typename?: 'Query';
  document?: Maybe<Document>;
};


export type QueryDocumentArgs = {
  id: Scalars['ID']['input'];
  minRole?: InputMaybe<Role>;
};

export type Resource = {
  id: Scalars['ID']['output'];
  visibility: Visibility | `${Visibility}`;
};

export enum Role {
  Admin = 'ADMIN',
  Editor = 'EDITOR',
  Viewer = 'VIEWER'
}

export enum Visibility {
  Private = 'PRIVATE',
  Public = 'PUBLIC'
}
