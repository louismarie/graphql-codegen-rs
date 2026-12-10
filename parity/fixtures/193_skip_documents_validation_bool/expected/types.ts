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

export enum Level {
  Error = 'ERROR',
  Info = 'INFO',
  Warn = 'WARN'
}

export type LogEntry = {
  __typename?: 'LogEntry';
  id: Scalars['ID']['output'];
  level: Level;
  message: Scalars['String']['output'];
};

export type Query = {
  __typename?: 'Query';
  logs: Array<LogEntry>;
};


export type QueryLogsArgs = {
  level?: InputMaybe<Level>;
  limit?: InputMaybe<Scalars['Int']['input']>;
};
