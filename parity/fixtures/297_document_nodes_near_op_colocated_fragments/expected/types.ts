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

export type Course = {
  __typename?: 'Course';
  credits: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  title: Scalars['String']['output'];
};

export type Enrollment = {
  __typename?: 'Enrollment';
  course: Course;
  id: Scalars['ID']['output'];
};

export type Query = {
  __typename?: 'Query';
  course?: Maybe<Course>;
  enrollments: Array<Enrollment>;
};


export type QueryCourseArgs = {
  id: Scalars['ID']['input'];
};
