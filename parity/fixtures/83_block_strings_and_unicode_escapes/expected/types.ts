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

/**
 * Root query description
 *   with nested indentation
 * and escaped """triple quotes"""
 *
 * plus a blank line above
 */
export type Query = {
  __typename?: 'Query';
  /**
   * First line inline
   * indented second line
   *   deeper third line
   */
  greet: Scalars['String']['output'];
  /** Single-line escaped: "quoted" \backslash\ 	 tab */
  status: Status;
};


/**
 * Root query description
 *   with nested indentation
 * and escaped """triple quotes"""
 *
 * plus a blank line above
 */
export type QueryGreetArgs = {
  msg?: InputMaybe<Scalars['String']['input']>;
};

/** Status enum description */
export enum Status {
  /** Active state with """quotes""" */
  Active = 'ACTIVE',
  /** Archived — done */
  Archived = 'ARCHIVED'
}
