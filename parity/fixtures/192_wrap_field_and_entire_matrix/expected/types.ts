export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type FieldWrapper<T> = Promise<T> | T;
export type EntireFieldWrapper<T> = () => T;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export const Env = {
  Dev: 'DEV',
  Prod: 'PROD',
  Staging: 'STAGING'
} as const;

export type Env = typeof Env[keyof typeof Env];
export type Query = {
  __typename?: 'Query';
  service?: EntireFieldWrapper<Maybe<FieldWrapper<Service>>>;
};


export type Query_ServiceArgs = {
  env?: InputMaybe<Env>;
  id: Scalars['ID']['input'];
};

export type Service = {
  __typename?: 'Service';
  endpoints: EntireFieldWrapper<Array<FieldWrapper<Scalars['String']['output']>>>;
  env: EntireFieldWrapper<FieldWrapper<Env | `${Env}`>>;
  fallbackEnv?: EntireFieldWrapper<Maybe<FieldWrapper<Env | `${Env}`>>>;
  id: EntireFieldWrapper<FieldWrapper<Scalars['ID']['output']>>;
  name: EntireFieldWrapper<FieldWrapper<Scalars['String']['output']>>;
};


export type Service_EndpointsArgs = {
  secure?: InputMaybe<Scalars['Boolean']['input']>;
};

export type ServiceInput = {
  env: Env | `${Env}`;
  name: Scalars['String']['input'];
};
