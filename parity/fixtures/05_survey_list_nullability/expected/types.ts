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

export type Query = {
  __typename?: 'Query';
  surveyResponse?: Maybe<SurveyResponse>;
};


export type QuerySurveyResponseArgs = {
  id: Scalars['ID']['input'];
};

export type SurveyResponse = {
  __typename?: 'SurveyResponse';
  annotationGrid?: Maybe<Array<Maybe<Array<Maybe<Scalars['String']['output']>>>>>;
  editableTags: Array<Maybe<Scalars['String']['output']>>;
  optionalComments?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  scoreGrid: Array<Array<Scalars['Int']['output']>>;
  selectedTags: Array<Scalars['String']['output']>;
  submittedComments?: Maybe<Array<Scalars['String']['output']>>;
};
