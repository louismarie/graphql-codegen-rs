import { GraphQLResolveInfo, GraphQLScalarType, GraphQLScalarTypeConfig } from 'graphql';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type RequireFields<T, K extends keyof T> = Omit<T, K> & { [P in K]-?: NonNullable<T[P]> };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: string; output: string; }
  Decimal: { input: string; output: string; }
  JSON: { input: Record<string, unknown>; output: Record<string, unknown>; }
  UUID: { input: string; output: string; }
};

export type AuditMeta = {
  __typename?: 'AuditMeta';
  actorId?: Maybe<Scalars['UUID']['output']>;
  createdAt: Scalars['DateTime']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type BatchStats = {
  __typename?: 'BatchStats';
  durationMs: Scalars['Float']['output'];
  failed: Scalars['Int']['output'];
  processed: Scalars['Int']['output'];
};

export type Domain01Connection = {
  __typename?: 'Domain01Connection';
  edges: Array<Domain01Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain01CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain01Status>;
};

export type Domain01Edge = {
  __typename?: 'Domain01Edge';
  cursor: Scalars['String']['output'];
  node: Domain01Entity;
};

export type Domain01Entity = Node & {
  __typename?: 'Domain01Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain01Status;
};


export type Domain01EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain01Event = {
  __typename?: 'Domain01Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain01Entity;
  id: Scalars['UUID']['output'];
};

export type Domain01FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain01Status>;
};

export type Domain01Result = Domain01Entity | Domain01Event;

export enum Domain01Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain02Connection = {
  __typename?: 'Domain02Connection';
  edges: Array<Domain02Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain02CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain02Status>;
};

export type Domain02Edge = {
  __typename?: 'Domain02Edge';
  cursor: Scalars['String']['output'];
  node: Domain02Entity;
};

export type Domain02Entity = Node & {
  __typename?: 'Domain02Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain02Status;
};


export type Domain02EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain02Event = {
  __typename?: 'Domain02Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain02Entity;
  id: Scalars['UUID']['output'];
};

export type Domain02FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain02Status>;
};

export type Domain02Result = Domain02Entity | Domain02Event;

export enum Domain02Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain03Connection = {
  __typename?: 'Domain03Connection';
  edges: Array<Domain03Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain03CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain03Status>;
};

export type Domain03Edge = {
  __typename?: 'Domain03Edge';
  cursor: Scalars['String']['output'];
  node: Domain03Entity;
};

export type Domain03Entity = Node & {
  __typename?: 'Domain03Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain03Status;
};


export type Domain03EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain03Event = {
  __typename?: 'Domain03Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain03Entity;
  id: Scalars['UUID']['output'];
};

export type Domain03FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain03Status>;
};

export type Domain03Result = Domain03Entity | Domain03Event;

export enum Domain03Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain04Connection = {
  __typename?: 'Domain04Connection';
  edges: Array<Domain04Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain04CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain04Status>;
};

export type Domain04Edge = {
  __typename?: 'Domain04Edge';
  cursor: Scalars['String']['output'];
  node: Domain04Entity;
};

export type Domain04Entity = Node & {
  __typename?: 'Domain04Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain04Status;
};


export type Domain04EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain04Event = {
  __typename?: 'Domain04Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain04Entity;
  id: Scalars['UUID']['output'];
};

export type Domain04FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain04Status>;
};

export type Domain04Result = Domain04Entity | Domain04Event;

export enum Domain04Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain05Connection = {
  __typename?: 'Domain05Connection';
  edges: Array<Domain05Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain05CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain05Status>;
};

export type Domain05Edge = {
  __typename?: 'Domain05Edge';
  cursor: Scalars['String']['output'];
  node: Domain05Entity;
};

export type Domain05Entity = Node & {
  __typename?: 'Domain05Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain05Status;
};


export type Domain05EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain05Event = {
  __typename?: 'Domain05Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain05Entity;
  id: Scalars['UUID']['output'];
};

export type Domain05FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain05Status>;
};

export type Domain05Result = Domain05Entity | Domain05Event;

export enum Domain05Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain06Connection = {
  __typename?: 'Domain06Connection';
  edges: Array<Domain06Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain06CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain06Status>;
};

export type Domain06Edge = {
  __typename?: 'Domain06Edge';
  cursor: Scalars['String']['output'];
  node: Domain06Entity;
};

export type Domain06Entity = Node & {
  __typename?: 'Domain06Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain06Status;
};


export type Domain06EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain06Event = {
  __typename?: 'Domain06Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain06Entity;
  id: Scalars['UUID']['output'];
};

export type Domain06FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain06Status>;
};

export type Domain06Result = Domain06Entity | Domain06Event;

export enum Domain06Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain07Connection = {
  __typename?: 'Domain07Connection';
  edges: Array<Domain07Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain07CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain07Status>;
};

export type Domain07Edge = {
  __typename?: 'Domain07Edge';
  cursor: Scalars['String']['output'];
  node: Domain07Entity;
};

export type Domain07Entity = Node & {
  __typename?: 'Domain07Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain07Status;
};


export type Domain07EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain07Event = {
  __typename?: 'Domain07Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain07Entity;
  id: Scalars['UUID']['output'];
};

export type Domain07FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain07Status>;
};

export type Domain07Result = Domain07Entity | Domain07Event;

export enum Domain07Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain08Connection = {
  __typename?: 'Domain08Connection';
  edges: Array<Domain08Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain08CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain08Status>;
};

export type Domain08Edge = {
  __typename?: 'Domain08Edge';
  cursor: Scalars['String']['output'];
  node: Domain08Entity;
};

export type Domain08Entity = Node & {
  __typename?: 'Domain08Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain08Status;
};


export type Domain08EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain08Event = {
  __typename?: 'Domain08Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain08Entity;
  id: Scalars['UUID']['output'];
};

export type Domain08FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain08Status>;
};

export type Domain08Result = Domain08Entity | Domain08Event;

export enum Domain08Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain09Connection = {
  __typename?: 'Domain09Connection';
  edges: Array<Domain09Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain09CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain09Status>;
};

export type Domain09Edge = {
  __typename?: 'Domain09Edge';
  cursor: Scalars['String']['output'];
  node: Domain09Entity;
};

export type Domain09Entity = Node & {
  __typename?: 'Domain09Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain09Status;
};


export type Domain09EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain09Event = {
  __typename?: 'Domain09Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain09Entity;
  id: Scalars['UUID']['output'];
};

export type Domain09FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain09Status>;
};

export type Domain09Result = Domain09Entity | Domain09Event;

export enum Domain09Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain10Connection = {
  __typename?: 'Domain10Connection';
  edges: Array<Domain10Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain10CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain10Status>;
};

export type Domain10Edge = {
  __typename?: 'Domain10Edge';
  cursor: Scalars['String']['output'];
  node: Domain10Entity;
};

export type Domain10Entity = Node & {
  __typename?: 'Domain10Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain10Status;
};


export type Domain10EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain10Event = {
  __typename?: 'Domain10Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain10Entity;
  id: Scalars['UUID']['output'];
};

export type Domain10FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain10Status>;
};

export type Domain10Result = Domain10Entity | Domain10Event;

export enum Domain10Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain11Connection = {
  __typename?: 'Domain11Connection';
  edges: Array<Domain11Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain11CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain11Status>;
};

export type Domain11Edge = {
  __typename?: 'Domain11Edge';
  cursor: Scalars['String']['output'];
  node: Domain11Entity;
};

export type Domain11Entity = Node & {
  __typename?: 'Domain11Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain11Status;
};


export type Domain11EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain11Event = {
  __typename?: 'Domain11Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain11Entity;
  id: Scalars['UUID']['output'];
};

export type Domain11FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain11Status>;
};

export type Domain11Result = Domain11Entity | Domain11Event;

export enum Domain11Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain12Connection = {
  __typename?: 'Domain12Connection';
  edges: Array<Domain12Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain12CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain12Status>;
};

export type Domain12Edge = {
  __typename?: 'Domain12Edge';
  cursor: Scalars['String']['output'];
  node: Domain12Entity;
};

export type Domain12Entity = Node & {
  __typename?: 'Domain12Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain12Status;
};


export type Domain12EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain12Event = {
  __typename?: 'Domain12Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain12Entity;
  id: Scalars['UUID']['output'];
};

export type Domain12FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain12Status>;
};

export type Domain12Result = Domain12Entity | Domain12Event;

export enum Domain12Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain13Connection = {
  __typename?: 'Domain13Connection';
  edges: Array<Domain13Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain13CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain13Status>;
};

export type Domain13Edge = {
  __typename?: 'Domain13Edge';
  cursor: Scalars['String']['output'];
  node: Domain13Entity;
};

export type Domain13Entity = Node & {
  __typename?: 'Domain13Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain13Status;
};


export type Domain13EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain13Event = {
  __typename?: 'Domain13Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain13Entity;
  id: Scalars['UUID']['output'];
};

export type Domain13FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain13Status>;
};

export type Domain13Result = Domain13Entity | Domain13Event;

export enum Domain13Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain14Connection = {
  __typename?: 'Domain14Connection';
  edges: Array<Domain14Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain14CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain14Status>;
};

export type Domain14Edge = {
  __typename?: 'Domain14Edge';
  cursor: Scalars['String']['output'];
  node: Domain14Entity;
};

export type Domain14Entity = Node & {
  __typename?: 'Domain14Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain14Status;
};


export type Domain14EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain14Event = {
  __typename?: 'Domain14Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain14Entity;
  id: Scalars['UUID']['output'];
};

export type Domain14FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain14Status>;
};

export type Domain14Result = Domain14Entity | Domain14Event;

export enum Domain14Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain15Connection = {
  __typename?: 'Domain15Connection';
  edges: Array<Domain15Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain15CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain15Status>;
};

export type Domain15Edge = {
  __typename?: 'Domain15Edge';
  cursor: Scalars['String']['output'];
  node: Domain15Entity;
};

export type Domain15Entity = Node & {
  __typename?: 'Domain15Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain15Status;
};


export type Domain15EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain15Event = {
  __typename?: 'Domain15Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain15Entity;
  id: Scalars['UUID']['output'];
};

export type Domain15FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain15Status>;
};

export type Domain15Result = Domain15Entity | Domain15Event;

export enum Domain15Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain16Connection = {
  __typename?: 'Domain16Connection';
  edges: Array<Domain16Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain16CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain16Status>;
};

export type Domain16Edge = {
  __typename?: 'Domain16Edge';
  cursor: Scalars['String']['output'];
  node: Domain16Entity;
};

export type Domain16Entity = Node & {
  __typename?: 'Domain16Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain16Status;
};


export type Domain16EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain16Event = {
  __typename?: 'Domain16Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain16Entity;
  id: Scalars['UUID']['output'];
};

export type Domain16FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain16Status>;
};

export type Domain16Result = Domain16Entity | Domain16Event;

export enum Domain16Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain17Connection = {
  __typename?: 'Domain17Connection';
  edges: Array<Domain17Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain17CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain17Status>;
};

export type Domain17Edge = {
  __typename?: 'Domain17Edge';
  cursor: Scalars['String']['output'];
  node: Domain17Entity;
};

export type Domain17Entity = Node & {
  __typename?: 'Domain17Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain17Status;
};


export type Domain17EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain17Event = {
  __typename?: 'Domain17Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain17Entity;
  id: Scalars['UUID']['output'];
};

export type Domain17FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain17Status>;
};

export type Domain17Result = Domain17Entity | Domain17Event;

export enum Domain17Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain18Connection = {
  __typename?: 'Domain18Connection';
  edges: Array<Domain18Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain18CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain18Status>;
};

export type Domain18Edge = {
  __typename?: 'Domain18Edge';
  cursor: Scalars['String']['output'];
  node: Domain18Entity;
};

export type Domain18Entity = Node & {
  __typename?: 'Domain18Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain18Status;
};


export type Domain18EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain18Event = {
  __typename?: 'Domain18Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain18Entity;
  id: Scalars['UUID']['output'];
};

export type Domain18FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain18Status>;
};

export type Domain18Result = Domain18Entity | Domain18Event;

export enum Domain18Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain19Connection = {
  __typename?: 'Domain19Connection';
  edges: Array<Domain19Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain19CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain19Status>;
};

export type Domain19Edge = {
  __typename?: 'Domain19Edge';
  cursor: Scalars['String']['output'];
  node: Domain19Entity;
};

export type Domain19Entity = Node & {
  __typename?: 'Domain19Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain19Status;
};


export type Domain19EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain19Event = {
  __typename?: 'Domain19Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain19Entity;
  id: Scalars['UUID']['output'];
};

export type Domain19FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain19Status>;
};

export type Domain19Result = Domain19Entity | Domain19Event;

export enum Domain19Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain20Connection = {
  __typename?: 'Domain20Connection';
  edges: Array<Domain20Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain20CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain20Status>;
};

export type Domain20Edge = {
  __typename?: 'Domain20Edge';
  cursor: Scalars['String']['output'];
  node: Domain20Entity;
};

export type Domain20Entity = Node & {
  __typename?: 'Domain20Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain20Status;
};


export type Domain20EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain20Event = {
  __typename?: 'Domain20Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain20Entity;
  id: Scalars['UUID']['output'];
};

export type Domain20FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain20Status>;
};

export type Domain20Result = Domain20Entity | Domain20Event;

export enum Domain20Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain21Connection = {
  __typename?: 'Domain21Connection';
  edges: Array<Domain21Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain21CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain21Status>;
};

export type Domain21Edge = {
  __typename?: 'Domain21Edge';
  cursor: Scalars['String']['output'];
  node: Domain21Entity;
};

export type Domain21Entity = Node & {
  __typename?: 'Domain21Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain21Status;
};


export type Domain21EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain21Event = {
  __typename?: 'Domain21Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain21Entity;
  id: Scalars['UUID']['output'];
};

export type Domain21FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain21Status>;
};

export type Domain21Result = Domain21Entity | Domain21Event;

export enum Domain21Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain22Connection = {
  __typename?: 'Domain22Connection';
  edges: Array<Domain22Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain22CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain22Status>;
};

export type Domain22Edge = {
  __typename?: 'Domain22Edge';
  cursor: Scalars['String']['output'];
  node: Domain22Entity;
};

export type Domain22Entity = Node & {
  __typename?: 'Domain22Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain22Status;
};


export type Domain22EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain22Event = {
  __typename?: 'Domain22Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain22Entity;
  id: Scalars['UUID']['output'];
};

export type Domain22FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain22Status>;
};

export type Domain22Result = Domain22Entity | Domain22Event;

export enum Domain22Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain23Connection = {
  __typename?: 'Domain23Connection';
  edges: Array<Domain23Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain23CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain23Status>;
};

export type Domain23Edge = {
  __typename?: 'Domain23Edge';
  cursor: Scalars['String']['output'];
  node: Domain23Entity;
};

export type Domain23Entity = Node & {
  __typename?: 'Domain23Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain23Status;
};


export type Domain23EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain23Event = {
  __typename?: 'Domain23Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain23Entity;
  id: Scalars['UUID']['output'];
};

export type Domain23FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain23Status>;
};

export type Domain23Result = Domain23Entity | Domain23Event;

export enum Domain23Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain24Connection = {
  __typename?: 'Domain24Connection';
  edges: Array<Domain24Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain24CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain24Status>;
};

export type Domain24Edge = {
  __typename?: 'Domain24Edge';
  cursor: Scalars['String']['output'];
  node: Domain24Entity;
};

export type Domain24Entity = Node & {
  __typename?: 'Domain24Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain24Status;
};


export type Domain24EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain24Event = {
  __typename?: 'Domain24Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain24Entity;
  id: Scalars['UUID']['output'];
};

export type Domain24FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain24Status>;
};

export type Domain24Result = Domain24Entity | Domain24Event;

export enum Domain24Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain25Connection = {
  __typename?: 'Domain25Connection';
  edges: Array<Domain25Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain25CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain25Status>;
};

export type Domain25Edge = {
  __typename?: 'Domain25Edge';
  cursor: Scalars['String']['output'];
  node: Domain25Entity;
};

export type Domain25Entity = Node & {
  __typename?: 'Domain25Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain25Status;
};


export type Domain25EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain25Event = {
  __typename?: 'Domain25Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain25Entity;
  id: Scalars['UUID']['output'];
};

export type Domain25FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain25Status>;
};

export type Domain25Result = Domain25Entity | Domain25Event;

export enum Domain25Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain26Connection = {
  __typename?: 'Domain26Connection';
  edges: Array<Domain26Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain26CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain26Status>;
};

export type Domain26Edge = {
  __typename?: 'Domain26Edge';
  cursor: Scalars['String']['output'];
  node: Domain26Entity;
};

export type Domain26Entity = Node & {
  __typename?: 'Domain26Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain26Status;
};


export type Domain26EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain26Event = {
  __typename?: 'Domain26Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain26Entity;
  id: Scalars['UUID']['output'];
};

export type Domain26FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain26Status>;
};

export type Domain26Result = Domain26Entity | Domain26Event;

export enum Domain26Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain27Connection = {
  __typename?: 'Domain27Connection';
  edges: Array<Domain27Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain27CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain27Status>;
};

export type Domain27Edge = {
  __typename?: 'Domain27Edge';
  cursor: Scalars['String']['output'];
  node: Domain27Entity;
};

export type Domain27Entity = Node & {
  __typename?: 'Domain27Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain27Status;
};


export type Domain27EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain27Event = {
  __typename?: 'Domain27Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain27Entity;
  id: Scalars['UUID']['output'];
};

export type Domain27FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain27Status>;
};

export type Domain27Result = Domain27Entity | Domain27Event;

export enum Domain27Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain28Connection = {
  __typename?: 'Domain28Connection';
  edges: Array<Domain28Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain28CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain28Status>;
};

export type Domain28Edge = {
  __typename?: 'Domain28Edge';
  cursor: Scalars['String']['output'];
  node: Domain28Entity;
};

export type Domain28Entity = Node & {
  __typename?: 'Domain28Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain28Status;
};


export type Domain28EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain28Event = {
  __typename?: 'Domain28Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain28Entity;
  id: Scalars['UUID']['output'];
};

export type Domain28FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain28Status>;
};

export type Domain28Result = Domain28Entity | Domain28Event;

export enum Domain28Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain29Connection = {
  __typename?: 'Domain29Connection';
  edges: Array<Domain29Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain29CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain29Status>;
};

export type Domain29Edge = {
  __typename?: 'Domain29Edge';
  cursor: Scalars['String']['output'];
  node: Domain29Entity;
};

export type Domain29Entity = Node & {
  __typename?: 'Domain29Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain29Status;
};


export type Domain29EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain29Event = {
  __typename?: 'Domain29Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain29Entity;
  id: Scalars['UUID']['output'];
};

export type Domain29FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain29Status>;
};

export type Domain29Result = Domain29Entity | Domain29Event;

export enum Domain29Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain30Connection = {
  __typename?: 'Domain30Connection';
  edges: Array<Domain30Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain30CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain30Status>;
};

export type Domain30Edge = {
  __typename?: 'Domain30Edge';
  cursor: Scalars['String']['output'];
  node: Domain30Entity;
};

export type Domain30Entity = Node & {
  __typename?: 'Domain30Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain30Status;
};


export type Domain30EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain30Event = {
  __typename?: 'Domain30Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain30Entity;
  id: Scalars['UUID']['output'];
};

export type Domain30FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain30Status>;
};

export type Domain30Result = Domain30Entity | Domain30Event;

export enum Domain30Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain31Connection = {
  __typename?: 'Domain31Connection';
  edges: Array<Domain31Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain31CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain31Status>;
};

export type Domain31Edge = {
  __typename?: 'Domain31Edge';
  cursor: Scalars['String']['output'];
  node: Domain31Entity;
};

export type Domain31Entity = Node & {
  __typename?: 'Domain31Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain31Status;
};


export type Domain31EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain31Event = {
  __typename?: 'Domain31Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain31Entity;
  id: Scalars['UUID']['output'];
};

export type Domain31FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain31Status>;
};

export type Domain31Result = Domain31Entity | Domain31Event;

export enum Domain31Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain32Connection = {
  __typename?: 'Domain32Connection';
  edges: Array<Domain32Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain32CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain32Status>;
};

export type Domain32Edge = {
  __typename?: 'Domain32Edge';
  cursor: Scalars['String']['output'];
  node: Domain32Entity;
};

export type Domain32Entity = Node & {
  __typename?: 'Domain32Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain32Status;
};


export type Domain32EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain32Event = {
  __typename?: 'Domain32Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain32Entity;
  id: Scalars['UUID']['output'];
};

export type Domain32FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain32Status>;
};

export type Domain32Result = Domain32Entity | Domain32Event;

export enum Domain32Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain33Connection = {
  __typename?: 'Domain33Connection';
  edges: Array<Domain33Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain33CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain33Status>;
};

export type Domain33Edge = {
  __typename?: 'Domain33Edge';
  cursor: Scalars['String']['output'];
  node: Domain33Entity;
};

export type Domain33Entity = Node & {
  __typename?: 'Domain33Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain33Status;
};


export type Domain33EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain33Event = {
  __typename?: 'Domain33Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain33Entity;
  id: Scalars['UUID']['output'];
};

export type Domain33FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain33Status>;
};

export type Domain33Result = Domain33Entity | Domain33Event;

export enum Domain33Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain34Connection = {
  __typename?: 'Domain34Connection';
  edges: Array<Domain34Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain34CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain34Status>;
};

export type Domain34Edge = {
  __typename?: 'Domain34Edge';
  cursor: Scalars['String']['output'];
  node: Domain34Entity;
};

export type Domain34Entity = Node & {
  __typename?: 'Domain34Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain34Status;
};


export type Domain34EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain34Event = {
  __typename?: 'Domain34Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain34Entity;
  id: Scalars['UUID']['output'];
};

export type Domain34FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain34Status>;
};

export type Domain34Result = Domain34Entity | Domain34Event;

export enum Domain34Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain35Connection = {
  __typename?: 'Domain35Connection';
  edges: Array<Domain35Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain35CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain35Status>;
};

export type Domain35Edge = {
  __typename?: 'Domain35Edge';
  cursor: Scalars['String']['output'];
  node: Domain35Entity;
};

export type Domain35Entity = Node & {
  __typename?: 'Domain35Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain35Status;
};


export type Domain35EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain35Event = {
  __typename?: 'Domain35Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain35Entity;
  id: Scalars['UUID']['output'];
};

export type Domain35FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain35Status>;
};

export type Domain35Result = Domain35Entity | Domain35Event;

export enum Domain35Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain36Connection = {
  __typename?: 'Domain36Connection';
  edges: Array<Domain36Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain36CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain36Status>;
};

export type Domain36Edge = {
  __typename?: 'Domain36Edge';
  cursor: Scalars['String']['output'];
  node: Domain36Entity;
};

export type Domain36Entity = Node & {
  __typename?: 'Domain36Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain36Status;
};


export type Domain36EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain36Event = {
  __typename?: 'Domain36Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain36Entity;
  id: Scalars['UUID']['output'];
};

export type Domain36FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain36Status>;
};

export type Domain36Result = Domain36Entity | Domain36Event;

export enum Domain36Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain37Connection = {
  __typename?: 'Domain37Connection';
  edges: Array<Domain37Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain37CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain37Status>;
};

export type Domain37Edge = {
  __typename?: 'Domain37Edge';
  cursor: Scalars['String']['output'];
  node: Domain37Entity;
};

export type Domain37Entity = Node & {
  __typename?: 'Domain37Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain37Status;
};


export type Domain37EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain37Event = {
  __typename?: 'Domain37Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain37Entity;
  id: Scalars['UUID']['output'];
};

export type Domain37FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain37Status>;
};

export type Domain37Result = Domain37Entity | Domain37Event;

export enum Domain37Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain38Connection = {
  __typename?: 'Domain38Connection';
  edges: Array<Domain38Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain38CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain38Status>;
};

export type Domain38Edge = {
  __typename?: 'Domain38Edge';
  cursor: Scalars['String']['output'];
  node: Domain38Entity;
};

export type Domain38Entity = Node & {
  __typename?: 'Domain38Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain38Status;
};


export type Domain38EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain38Event = {
  __typename?: 'Domain38Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain38Entity;
  id: Scalars['UUID']['output'];
};

export type Domain38FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain38Status>;
};

export type Domain38Result = Domain38Entity | Domain38Event;

export enum Domain38Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain39Connection = {
  __typename?: 'Domain39Connection';
  edges: Array<Domain39Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain39CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain39Status>;
};

export type Domain39Edge = {
  __typename?: 'Domain39Edge';
  cursor: Scalars['String']['output'];
  node: Domain39Entity;
};

export type Domain39Entity = Node & {
  __typename?: 'Domain39Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain39Status;
};


export type Domain39EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain39Event = {
  __typename?: 'Domain39Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain39Entity;
  id: Scalars['UUID']['output'];
};

export type Domain39FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain39Status>;
};

export type Domain39Result = Domain39Entity | Domain39Event;

export enum Domain39Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain40Connection = {
  __typename?: 'Domain40Connection';
  edges: Array<Domain40Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain40CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain40Status>;
};

export type Domain40Edge = {
  __typename?: 'Domain40Edge';
  cursor: Scalars['String']['output'];
  node: Domain40Entity;
};

export type Domain40Entity = Node & {
  __typename?: 'Domain40Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain40Status;
};


export type Domain40EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain40Event = {
  __typename?: 'Domain40Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain40Entity;
  id: Scalars['UUID']['output'];
};

export type Domain40FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain40Status>;
};

export type Domain40Result = Domain40Entity | Domain40Event;

export enum Domain40Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain41Connection = {
  __typename?: 'Domain41Connection';
  edges: Array<Domain41Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain41CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain41Status>;
};

export type Domain41Edge = {
  __typename?: 'Domain41Edge';
  cursor: Scalars['String']['output'];
  node: Domain41Entity;
};

export type Domain41Entity = Node & {
  __typename?: 'Domain41Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain41Status;
};


export type Domain41EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain41Event = {
  __typename?: 'Domain41Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain41Entity;
  id: Scalars['UUID']['output'];
};

export type Domain41FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain41Status>;
};

export type Domain41Result = Domain41Entity | Domain41Event;

export enum Domain41Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain42Connection = {
  __typename?: 'Domain42Connection';
  edges: Array<Domain42Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain42CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain42Status>;
};

export type Domain42Edge = {
  __typename?: 'Domain42Edge';
  cursor: Scalars['String']['output'];
  node: Domain42Entity;
};

export type Domain42Entity = Node & {
  __typename?: 'Domain42Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain42Status;
};


export type Domain42EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain42Event = {
  __typename?: 'Domain42Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain42Entity;
  id: Scalars['UUID']['output'];
};

export type Domain42FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain42Status>;
};

export type Domain42Result = Domain42Entity | Domain42Event;

export enum Domain42Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain43Connection = {
  __typename?: 'Domain43Connection';
  edges: Array<Domain43Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain43CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain43Status>;
};

export type Domain43Edge = {
  __typename?: 'Domain43Edge';
  cursor: Scalars['String']['output'];
  node: Domain43Entity;
};

export type Domain43Entity = Node & {
  __typename?: 'Domain43Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain43Status;
};


export type Domain43EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain43Event = {
  __typename?: 'Domain43Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain43Entity;
  id: Scalars['UUID']['output'];
};

export type Domain43FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain43Status>;
};

export type Domain43Result = Domain43Entity | Domain43Event;

export enum Domain43Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain44Connection = {
  __typename?: 'Domain44Connection';
  edges: Array<Domain44Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain44CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain44Status>;
};

export type Domain44Edge = {
  __typename?: 'Domain44Edge';
  cursor: Scalars['String']['output'];
  node: Domain44Entity;
};

export type Domain44Entity = Node & {
  __typename?: 'Domain44Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain44Status;
};


export type Domain44EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain44Event = {
  __typename?: 'Domain44Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain44Entity;
  id: Scalars['UUID']['output'];
};

export type Domain44FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain44Status>;
};

export type Domain44Result = Domain44Entity | Domain44Event;

export enum Domain44Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain45Connection = {
  __typename?: 'Domain45Connection';
  edges: Array<Domain45Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain45CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain45Status>;
};

export type Domain45Edge = {
  __typename?: 'Domain45Edge';
  cursor: Scalars['String']['output'];
  node: Domain45Entity;
};

export type Domain45Entity = Node & {
  __typename?: 'Domain45Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain45Status;
};


export type Domain45EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain45Event = {
  __typename?: 'Domain45Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain45Entity;
  id: Scalars['UUID']['output'];
};

export type Domain45FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain45Status>;
};

export type Domain45Result = Domain45Entity | Domain45Event;

export enum Domain45Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain46Connection = {
  __typename?: 'Domain46Connection';
  edges: Array<Domain46Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain46CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain46Status>;
};

export type Domain46Edge = {
  __typename?: 'Domain46Edge';
  cursor: Scalars['String']['output'];
  node: Domain46Entity;
};

export type Domain46Entity = Node & {
  __typename?: 'Domain46Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain46Status;
};


export type Domain46EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain46Event = {
  __typename?: 'Domain46Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain46Entity;
  id: Scalars['UUID']['output'];
};

export type Domain46FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain46Status>;
};

export type Domain46Result = Domain46Entity | Domain46Event;

export enum Domain46Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain47Connection = {
  __typename?: 'Domain47Connection';
  edges: Array<Domain47Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain47CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain47Status>;
};

export type Domain47Edge = {
  __typename?: 'Domain47Edge';
  cursor: Scalars['String']['output'];
  node: Domain47Entity;
};

export type Domain47Entity = Node & {
  __typename?: 'Domain47Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain47Status;
};


export type Domain47EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain47Event = {
  __typename?: 'Domain47Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain47Entity;
  id: Scalars['UUID']['output'];
};

export type Domain47FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain47Status>;
};

export type Domain47Result = Domain47Entity | Domain47Event;

export enum Domain47Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain48Connection = {
  __typename?: 'Domain48Connection';
  edges: Array<Domain48Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain48CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain48Status>;
};

export type Domain48Edge = {
  __typename?: 'Domain48Edge';
  cursor: Scalars['String']['output'];
  node: Domain48Entity;
};

export type Domain48Entity = Node & {
  __typename?: 'Domain48Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain48Status;
};


export type Domain48EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain48Event = {
  __typename?: 'Domain48Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain48Entity;
  id: Scalars['UUID']['output'];
};

export type Domain48FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain48Status>;
};

export type Domain48Result = Domain48Entity | Domain48Event;

export enum Domain48Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain49Connection = {
  __typename?: 'Domain49Connection';
  edges: Array<Domain49Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain49CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain49Status>;
};

export type Domain49Edge = {
  __typename?: 'Domain49Edge';
  cursor: Scalars['String']['output'];
  node: Domain49Entity;
};

export type Domain49Entity = Node & {
  __typename?: 'Domain49Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain49Status;
};


export type Domain49EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain49Event = {
  __typename?: 'Domain49Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain49Entity;
  id: Scalars['UUID']['output'];
};

export type Domain49FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain49Status>;
};

export type Domain49Result = Domain49Entity | Domain49Event;

export enum Domain49Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain50Connection = {
  __typename?: 'Domain50Connection';
  edges: Array<Domain50Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain50CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain50Status>;
};

export type Domain50Edge = {
  __typename?: 'Domain50Edge';
  cursor: Scalars['String']['output'];
  node: Domain50Entity;
};

export type Domain50Entity = Node & {
  __typename?: 'Domain50Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain50Status;
};


export type Domain50EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain50Event = {
  __typename?: 'Domain50Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain50Entity;
  id: Scalars['UUID']['output'];
};

export type Domain50FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain50Status>;
};

export type Domain50Result = Domain50Entity | Domain50Event;

export enum Domain50Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain51Connection = {
  __typename?: 'Domain51Connection';
  edges: Array<Domain51Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain51CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain51Status>;
};

export type Domain51Edge = {
  __typename?: 'Domain51Edge';
  cursor: Scalars['String']['output'];
  node: Domain51Entity;
};

export type Domain51Entity = Node & {
  __typename?: 'Domain51Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain51Status;
};


export type Domain51EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain51Event = {
  __typename?: 'Domain51Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain51Entity;
  id: Scalars['UUID']['output'];
};

export type Domain51FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain51Status>;
};

export type Domain51Result = Domain51Entity | Domain51Event;

export enum Domain51Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain52Connection = {
  __typename?: 'Domain52Connection';
  edges: Array<Domain52Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain52CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain52Status>;
};

export type Domain52Edge = {
  __typename?: 'Domain52Edge';
  cursor: Scalars['String']['output'];
  node: Domain52Entity;
};

export type Domain52Entity = Node & {
  __typename?: 'Domain52Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain52Status;
};


export type Domain52EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain52Event = {
  __typename?: 'Domain52Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain52Entity;
  id: Scalars['UUID']['output'];
};

export type Domain52FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain52Status>;
};

export type Domain52Result = Domain52Entity | Domain52Event;

export enum Domain52Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain53Connection = {
  __typename?: 'Domain53Connection';
  edges: Array<Domain53Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain53CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain53Status>;
};

export type Domain53Edge = {
  __typename?: 'Domain53Edge';
  cursor: Scalars['String']['output'];
  node: Domain53Entity;
};

export type Domain53Entity = Node & {
  __typename?: 'Domain53Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain53Status;
};


export type Domain53EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain53Event = {
  __typename?: 'Domain53Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain53Entity;
  id: Scalars['UUID']['output'];
};

export type Domain53FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain53Status>;
};

export type Domain53Result = Domain53Entity | Domain53Event;

export enum Domain53Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain54Connection = {
  __typename?: 'Domain54Connection';
  edges: Array<Domain54Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain54CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain54Status>;
};

export type Domain54Edge = {
  __typename?: 'Domain54Edge';
  cursor: Scalars['String']['output'];
  node: Domain54Entity;
};

export type Domain54Entity = Node & {
  __typename?: 'Domain54Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain54Status;
};


export type Domain54EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain54Event = {
  __typename?: 'Domain54Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain54Entity;
  id: Scalars['UUID']['output'];
};

export type Domain54FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain54Status>;
};

export type Domain54Result = Domain54Entity | Domain54Event;

export enum Domain54Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain55Connection = {
  __typename?: 'Domain55Connection';
  edges: Array<Domain55Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain55CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain55Status>;
};

export type Domain55Edge = {
  __typename?: 'Domain55Edge';
  cursor: Scalars['String']['output'];
  node: Domain55Entity;
};

export type Domain55Entity = Node & {
  __typename?: 'Domain55Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain55Status;
};


export type Domain55EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain55Event = {
  __typename?: 'Domain55Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain55Entity;
  id: Scalars['UUID']['output'];
};

export type Domain55FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain55Status>;
};

export type Domain55Result = Domain55Entity | Domain55Event;

export enum Domain55Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain56Connection = {
  __typename?: 'Domain56Connection';
  edges: Array<Domain56Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain56CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain56Status>;
};

export type Domain56Edge = {
  __typename?: 'Domain56Edge';
  cursor: Scalars['String']['output'];
  node: Domain56Entity;
};

export type Domain56Entity = Node & {
  __typename?: 'Domain56Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain56Status;
};


export type Domain56EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain56Event = {
  __typename?: 'Domain56Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain56Entity;
  id: Scalars['UUID']['output'];
};

export type Domain56FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain56Status>;
};

export type Domain56Result = Domain56Entity | Domain56Event;

export enum Domain56Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain57Connection = {
  __typename?: 'Domain57Connection';
  edges: Array<Domain57Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain57CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain57Status>;
};

export type Domain57Edge = {
  __typename?: 'Domain57Edge';
  cursor: Scalars['String']['output'];
  node: Domain57Entity;
};

export type Domain57Entity = Node & {
  __typename?: 'Domain57Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain57Status;
};


export type Domain57EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain57Event = {
  __typename?: 'Domain57Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain57Entity;
  id: Scalars['UUID']['output'];
};

export type Domain57FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain57Status>;
};

export type Domain57Result = Domain57Entity | Domain57Event;

export enum Domain57Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain58Connection = {
  __typename?: 'Domain58Connection';
  edges: Array<Domain58Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain58CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain58Status>;
};

export type Domain58Edge = {
  __typename?: 'Domain58Edge';
  cursor: Scalars['String']['output'];
  node: Domain58Entity;
};

export type Domain58Entity = Node & {
  __typename?: 'Domain58Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain58Status;
};


export type Domain58EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain58Event = {
  __typename?: 'Domain58Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain58Entity;
  id: Scalars['UUID']['output'];
};

export type Domain58FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain58Status>;
};

export type Domain58Result = Domain58Entity | Domain58Event;

export enum Domain58Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain59Connection = {
  __typename?: 'Domain59Connection';
  edges: Array<Domain59Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain59CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain59Status>;
};

export type Domain59Edge = {
  __typename?: 'Domain59Edge';
  cursor: Scalars['String']['output'];
  node: Domain59Entity;
};

export type Domain59Entity = Node & {
  __typename?: 'Domain59Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain59Status;
};


export type Domain59EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain59Event = {
  __typename?: 'Domain59Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain59Entity;
  id: Scalars['UUID']['output'];
};

export type Domain59FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain59Status>;
};

export type Domain59Result = Domain59Entity | Domain59Event;

export enum Domain59Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain60Connection = {
  __typename?: 'Domain60Connection';
  edges: Array<Domain60Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain60CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain60Status>;
};

export type Domain60Edge = {
  __typename?: 'Domain60Edge';
  cursor: Scalars['String']['output'];
  node: Domain60Entity;
};

export type Domain60Entity = Node & {
  __typename?: 'Domain60Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain60Status;
};


export type Domain60EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain60Event = {
  __typename?: 'Domain60Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain60Entity;
  id: Scalars['UUID']['output'];
};

export type Domain60FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain60Status>;
};

export type Domain60Result = Domain60Entity | Domain60Event;

export enum Domain60Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Domain61Connection = {
  __typename?: 'Domain61Connection';
  edges: Array<Domain61Edge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Domain61CreateInput = {
  amount?: InputMaybe<Scalars['Decimal']['input']>;
  name: Scalars['String']['input'];
  status?: InputMaybe<Domain61Status>;
};

export type Domain61Edge = {
  __typename?: 'Domain61Edge';
  cursor: Scalars['String']['output'];
  node: Domain61Entity;
};

export type Domain61Entity = Node & {
  __typename?: 'Domain61Entity';
  amount?: Maybe<Scalars['Decimal']['output']>;
  audit: AuditMeta;
  extra?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Domain61Status;
};


export type Domain61EntityExtraArgs = {
  key: Scalars['String']['input'];
};

export type Domain61Event = {
  __typename?: 'Domain61Event';
  emittedAt: Scalars['DateTime']['output'];
  entity: Domain61Entity;
  id: Scalars['UUID']['output'];
};

export type Domain61FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Domain61Status>;
};

export type Domain61Result = Domain61Entity | Domain61Event;

export enum Domain61Status {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type HealthCheck = {
  __typename?: 'HealthCheck';
  meta?: Maybe<Scalars['JSON']['output']>;
  ok: Scalars['Boolean']['output'];
  version: Scalars['String']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  createDomain01: Domain01Entity;
  createDomain02: Domain02Entity;
  createDomain03: Domain03Entity;
  createDomain04: Domain04Entity;
  createDomain05: Domain05Entity;
  createDomain06: Domain06Entity;
  createDomain07: Domain07Entity;
  createDomain08: Domain08Entity;
  createDomain09: Domain09Entity;
  createDomain10: Domain10Entity;
  createDomain11: Domain11Entity;
  createDomain12: Domain12Entity;
  createDomain13: Domain13Entity;
  createDomain14: Domain14Entity;
  createDomain15: Domain15Entity;
  createDomain16: Domain16Entity;
  createDomain17: Domain17Entity;
  createDomain18: Domain18Entity;
  createDomain19: Domain19Entity;
  createDomain20: Domain20Entity;
  createDomain21: Domain21Entity;
  createDomain22: Domain22Entity;
  createDomain23: Domain23Entity;
  createDomain24: Domain24Entity;
  createDomain25: Domain25Entity;
  createDomain26: Domain26Entity;
  createDomain27: Domain27Entity;
  createDomain28: Domain28Entity;
  createDomain29: Domain29Entity;
  createDomain30: Domain30Entity;
  createDomain31: Domain31Entity;
  createDomain32: Domain32Entity;
  createDomain33: Domain33Entity;
  createDomain34: Domain34Entity;
  createDomain35: Domain35Entity;
  createDomain36: Domain36Entity;
  createDomain37: Domain37Entity;
  createDomain38: Domain38Entity;
  createDomain39: Domain39Entity;
  createDomain40: Domain40Entity;
  createDomain41: Domain41Entity;
  createDomain42: Domain42Entity;
  createDomain43: Domain43Entity;
  createDomain44: Domain44Entity;
  createDomain45: Domain45Entity;
  createDomain46: Domain46Entity;
  createDomain47: Domain47Entity;
  createDomain48: Domain48Entity;
  createDomain49: Domain49Entity;
  createDomain50: Domain50Entity;
  createDomain51: Domain51Entity;
  createDomain52: Domain52Entity;
  createDomain53: Domain53Entity;
  createDomain54: Domain54Entity;
  createDomain55: Domain55Entity;
  createDomain56: Domain56Entity;
  createDomain57: Domain57Entity;
  createDomain58: Domain58Entity;
  createDomain59: Domain59Entity;
  createDomain60: Domain60Entity;
  createDomain61: Domain61Entity;
  ping: Scalars['Boolean']['output'];
};


export type MutationCreateDomain01Args = {
  input: Domain01CreateInput;
};


export type MutationCreateDomain02Args = {
  input: Domain02CreateInput;
};


export type MutationCreateDomain03Args = {
  input: Domain03CreateInput;
};


export type MutationCreateDomain04Args = {
  input: Domain04CreateInput;
};


export type MutationCreateDomain05Args = {
  input: Domain05CreateInput;
};


export type MutationCreateDomain06Args = {
  input: Domain06CreateInput;
};


export type MutationCreateDomain07Args = {
  input: Domain07CreateInput;
};


export type MutationCreateDomain08Args = {
  input: Domain08CreateInput;
};


export type MutationCreateDomain09Args = {
  input: Domain09CreateInput;
};


export type MutationCreateDomain10Args = {
  input: Domain10CreateInput;
};


export type MutationCreateDomain11Args = {
  input: Domain11CreateInput;
};


export type MutationCreateDomain12Args = {
  input: Domain12CreateInput;
};


export type MutationCreateDomain13Args = {
  input: Domain13CreateInput;
};


export type MutationCreateDomain14Args = {
  input: Domain14CreateInput;
};


export type MutationCreateDomain15Args = {
  input: Domain15CreateInput;
};


export type MutationCreateDomain16Args = {
  input: Domain16CreateInput;
};


export type MutationCreateDomain17Args = {
  input: Domain17CreateInput;
};


export type MutationCreateDomain18Args = {
  input: Domain18CreateInput;
};


export type MutationCreateDomain19Args = {
  input: Domain19CreateInput;
};


export type MutationCreateDomain20Args = {
  input: Domain20CreateInput;
};


export type MutationCreateDomain21Args = {
  input: Domain21CreateInput;
};


export type MutationCreateDomain22Args = {
  input: Domain22CreateInput;
};


export type MutationCreateDomain23Args = {
  input: Domain23CreateInput;
};


export type MutationCreateDomain24Args = {
  input: Domain24CreateInput;
};


export type MutationCreateDomain25Args = {
  input: Domain25CreateInput;
};


export type MutationCreateDomain26Args = {
  input: Domain26CreateInput;
};


export type MutationCreateDomain27Args = {
  input: Domain27CreateInput;
};


export type MutationCreateDomain28Args = {
  input: Domain28CreateInput;
};


export type MutationCreateDomain29Args = {
  input: Domain29CreateInput;
};


export type MutationCreateDomain30Args = {
  input: Domain30CreateInput;
};


export type MutationCreateDomain31Args = {
  input: Domain31CreateInput;
};


export type MutationCreateDomain32Args = {
  input: Domain32CreateInput;
};


export type MutationCreateDomain33Args = {
  input: Domain33CreateInput;
};


export type MutationCreateDomain34Args = {
  input: Domain34CreateInput;
};


export type MutationCreateDomain35Args = {
  input: Domain35CreateInput;
};


export type MutationCreateDomain36Args = {
  input: Domain36CreateInput;
};


export type MutationCreateDomain37Args = {
  input: Domain37CreateInput;
};


export type MutationCreateDomain38Args = {
  input: Domain38CreateInput;
};


export type MutationCreateDomain39Args = {
  input: Domain39CreateInput;
};


export type MutationCreateDomain40Args = {
  input: Domain40CreateInput;
};


export type MutationCreateDomain41Args = {
  input: Domain41CreateInput;
};


export type MutationCreateDomain42Args = {
  input: Domain42CreateInput;
};


export type MutationCreateDomain43Args = {
  input: Domain43CreateInput;
};


export type MutationCreateDomain44Args = {
  input: Domain44CreateInput;
};


export type MutationCreateDomain45Args = {
  input: Domain45CreateInput;
};


export type MutationCreateDomain46Args = {
  input: Domain46CreateInput;
};


export type MutationCreateDomain47Args = {
  input: Domain47CreateInput;
};


export type MutationCreateDomain48Args = {
  input: Domain48CreateInput;
};


export type MutationCreateDomain49Args = {
  input: Domain49CreateInput;
};


export type MutationCreateDomain50Args = {
  input: Domain50CreateInput;
};


export type MutationCreateDomain51Args = {
  input: Domain51CreateInput;
};


export type MutationCreateDomain52Args = {
  input: Domain52CreateInput;
};


export type MutationCreateDomain53Args = {
  input: Domain53CreateInput;
};


export type MutationCreateDomain54Args = {
  input: Domain54CreateInput;
};


export type MutationCreateDomain55Args = {
  input: Domain55CreateInput;
};


export type MutationCreateDomain56Args = {
  input: Domain56CreateInput;
};


export type MutationCreateDomain57Args = {
  input: Domain57CreateInput;
};


export type MutationCreateDomain58Args = {
  input: Domain58CreateInput;
};


export type MutationCreateDomain59Args = {
  input: Domain59CreateInput;
};


export type MutationCreateDomain60Args = {
  input: Domain60CreateInput;
};


export type MutationCreateDomain61Args = {
  input: Domain61CreateInput;
};

export type Node = {
  id: Scalars['ID']['output'];
};

export type PageInfo = {
  __typename?: 'PageInfo';
  endCursor?: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
};

export type Query = {
  __typename?: 'Query';
  domain01?: Maybe<Domain01Entity>;
  domain01List: Domain01Connection;
  domain01Lookup?: Maybe<Domain01Result>;
  domain02?: Maybe<Domain02Entity>;
  domain02List: Domain02Connection;
  domain02Lookup?: Maybe<Domain02Result>;
  domain03?: Maybe<Domain03Entity>;
  domain03List: Domain03Connection;
  domain03Lookup?: Maybe<Domain03Result>;
  domain04?: Maybe<Domain04Entity>;
  domain04List: Domain04Connection;
  domain04Lookup?: Maybe<Domain04Result>;
  domain05?: Maybe<Domain05Entity>;
  domain05List: Domain05Connection;
  domain05Lookup?: Maybe<Domain05Result>;
  domain06?: Maybe<Domain06Entity>;
  domain06List: Domain06Connection;
  domain06Lookup?: Maybe<Domain06Result>;
  domain07?: Maybe<Domain07Entity>;
  domain07List: Domain07Connection;
  domain07Lookup?: Maybe<Domain07Result>;
  domain08?: Maybe<Domain08Entity>;
  domain08List: Domain08Connection;
  domain08Lookup?: Maybe<Domain08Result>;
  domain09?: Maybe<Domain09Entity>;
  domain09List: Domain09Connection;
  domain09Lookup?: Maybe<Domain09Result>;
  domain10?: Maybe<Domain10Entity>;
  domain10List: Domain10Connection;
  domain10Lookup?: Maybe<Domain10Result>;
  domain11?: Maybe<Domain11Entity>;
  domain11List: Domain11Connection;
  domain11Lookup?: Maybe<Domain11Result>;
  domain12?: Maybe<Domain12Entity>;
  domain12List: Domain12Connection;
  domain12Lookup?: Maybe<Domain12Result>;
  domain13?: Maybe<Domain13Entity>;
  domain13List: Domain13Connection;
  domain13Lookup?: Maybe<Domain13Result>;
  domain14?: Maybe<Domain14Entity>;
  domain14List: Domain14Connection;
  domain14Lookup?: Maybe<Domain14Result>;
  domain15?: Maybe<Domain15Entity>;
  domain15List: Domain15Connection;
  domain15Lookup?: Maybe<Domain15Result>;
  domain16?: Maybe<Domain16Entity>;
  domain16List: Domain16Connection;
  domain16Lookup?: Maybe<Domain16Result>;
  domain17?: Maybe<Domain17Entity>;
  domain17List: Domain17Connection;
  domain17Lookup?: Maybe<Domain17Result>;
  domain18?: Maybe<Domain18Entity>;
  domain18List: Domain18Connection;
  domain18Lookup?: Maybe<Domain18Result>;
  domain19?: Maybe<Domain19Entity>;
  domain19List: Domain19Connection;
  domain19Lookup?: Maybe<Domain19Result>;
  domain20?: Maybe<Domain20Entity>;
  domain20List: Domain20Connection;
  domain20Lookup?: Maybe<Domain20Result>;
  domain21?: Maybe<Domain21Entity>;
  domain21List: Domain21Connection;
  domain21Lookup?: Maybe<Domain21Result>;
  domain22?: Maybe<Domain22Entity>;
  domain22List: Domain22Connection;
  domain22Lookup?: Maybe<Domain22Result>;
  domain23?: Maybe<Domain23Entity>;
  domain23List: Domain23Connection;
  domain23Lookup?: Maybe<Domain23Result>;
  domain24?: Maybe<Domain24Entity>;
  domain24List: Domain24Connection;
  domain24Lookup?: Maybe<Domain24Result>;
  domain25?: Maybe<Domain25Entity>;
  domain25List: Domain25Connection;
  domain25Lookup?: Maybe<Domain25Result>;
  domain26?: Maybe<Domain26Entity>;
  domain26List: Domain26Connection;
  domain26Lookup?: Maybe<Domain26Result>;
  domain27?: Maybe<Domain27Entity>;
  domain27List: Domain27Connection;
  domain27Lookup?: Maybe<Domain27Result>;
  domain28?: Maybe<Domain28Entity>;
  domain28List: Domain28Connection;
  domain28Lookup?: Maybe<Domain28Result>;
  domain29?: Maybe<Domain29Entity>;
  domain29List: Domain29Connection;
  domain29Lookup?: Maybe<Domain29Result>;
  domain30?: Maybe<Domain30Entity>;
  domain30List: Domain30Connection;
  domain30Lookup?: Maybe<Domain30Result>;
  domain31?: Maybe<Domain31Entity>;
  domain31List: Domain31Connection;
  domain31Lookup?: Maybe<Domain31Result>;
  domain32?: Maybe<Domain32Entity>;
  domain32List: Domain32Connection;
  domain32Lookup?: Maybe<Domain32Result>;
  domain33?: Maybe<Domain33Entity>;
  domain33List: Domain33Connection;
  domain33Lookup?: Maybe<Domain33Result>;
  domain34?: Maybe<Domain34Entity>;
  domain34List: Domain34Connection;
  domain34Lookup?: Maybe<Domain34Result>;
  domain35?: Maybe<Domain35Entity>;
  domain35List: Domain35Connection;
  domain35Lookup?: Maybe<Domain35Result>;
  domain36?: Maybe<Domain36Entity>;
  domain36List: Domain36Connection;
  domain36Lookup?: Maybe<Domain36Result>;
  domain37?: Maybe<Domain37Entity>;
  domain37List: Domain37Connection;
  domain37Lookup?: Maybe<Domain37Result>;
  domain38?: Maybe<Domain38Entity>;
  domain38List: Domain38Connection;
  domain38Lookup?: Maybe<Domain38Result>;
  domain39?: Maybe<Domain39Entity>;
  domain39List: Domain39Connection;
  domain39Lookup?: Maybe<Domain39Result>;
  domain40?: Maybe<Domain40Entity>;
  domain40List: Domain40Connection;
  domain40Lookup?: Maybe<Domain40Result>;
  domain41?: Maybe<Domain41Entity>;
  domain41List: Domain41Connection;
  domain41Lookup?: Maybe<Domain41Result>;
  domain42?: Maybe<Domain42Entity>;
  domain42List: Domain42Connection;
  domain42Lookup?: Maybe<Domain42Result>;
  domain43?: Maybe<Domain43Entity>;
  domain43List: Domain43Connection;
  domain43Lookup?: Maybe<Domain43Result>;
  domain44?: Maybe<Domain44Entity>;
  domain44List: Domain44Connection;
  domain44Lookup?: Maybe<Domain44Result>;
  domain45?: Maybe<Domain45Entity>;
  domain45List: Domain45Connection;
  domain45Lookup?: Maybe<Domain45Result>;
  domain46?: Maybe<Domain46Entity>;
  domain46List: Domain46Connection;
  domain46Lookup?: Maybe<Domain46Result>;
  domain47?: Maybe<Domain47Entity>;
  domain47List: Domain47Connection;
  domain47Lookup?: Maybe<Domain47Result>;
  domain48?: Maybe<Domain48Entity>;
  domain48List: Domain48Connection;
  domain48Lookup?: Maybe<Domain48Result>;
  domain49?: Maybe<Domain49Entity>;
  domain49List: Domain49Connection;
  domain49Lookup?: Maybe<Domain49Result>;
  domain50?: Maybe<Domain50Entity>;
  domain50List: Domain50Connection;
  domain50Lookup?: Maybe<Domain50Result>;
  domain51?: Maybe<Domain51Entity>;
  domain51List: Domain51Connection;
  domain51Lookup?: Maybe<Domain51Result>;
  domain52?: Maybe<Domain52Entity>;
  domain52List: Domain52Connection;
  domain52Lookup?: Maybe<Domain52Result>;
  domain53?: Maybe<Domain53Entity>;
  domain53List: Domain53Connection;
  domain53Lookup?: Maybe<Domain53Result>;
  domain54?: Maybe<Domain54Entity>;
  domain54List: Domain54Connection;
  domain54Lookup?: Maybe<Domain54Result>;
  domain55?: Maybe<Domain55Entity>;
  domain55List: Domain55Connection;
  domain55Lookup?: Maybe<Domain55Result>;
  domain56?: Maybe<Domain56Entity>;
  domain56List: Domain56Connection;
  domain56Lookup?: Maybe<Domain56Result>;
  domain57?: Maybe<Domain57Entity>;
  domain57List: Domain57Connection;
  domain57Lookup?: Maybe<Domain57Result>;
  domain58?: Maybe<Domain58Entity>;
  domain58List: Domain58Connection;
  domain58Lookup?: Maybe<Domain58Result>;
  domain59?: Maybe<Domain59Entity>;
  domain59List: Domain59Connection;
  domain59Lookup?: Maybe<Domain59Result>;
  domain60?: Maybe<Domain60Entity>;
  domain60List: Domain60Connection;
  domain60Lookup?: Maybe<Domain60Result>;
  domain61?: Maybe<Domain61Entity>;
  domain61List: Domain61Connection;
  domain61Lookup?: Maybe<Domain61Result>;
  health: HealthCheck;
  node?: Maybe<Node>;
};


export type QueryDomain01Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain01ListArgs = {
  filter?: InputMaybe<Domain01FilterInput>;
};


export type QueryDomain01LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain02Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain02ListArgs = {
  filter?: InputMaybe<Domain02FilterInput>;
};


export type QueryDomain02LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain03Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain03ListArgs = {
  filter?: InputMaybe<Domain03FilterInput>;
};


export type QueryDomain03LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain04Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain04ListArgs = {
  filter?: InputMaybe<Domain04FilterInput>;
};


export type QueryDomain04LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain05Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain05ListArgs = {
  filter?: InputMaybe<Domain05FilterInput>;
};


export type QueryDomain05LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain06Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain06ListArgs = {
  filter?: InputMaybe<Domain06FilterInput>;
};


export type QueryDomain06LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain07Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain07ListArgs = {
  filter?: InputMaybe<Domain07FilterInput>;
};


export type QueryDomain07LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain08Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain08ListArgs = {
  filter?: InputMaybe<Domain08FilterInput>;
};


export type QueryDomain08LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain09Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain09ListArgs = {
  filter?: InputMaybe<Domain09FilterInput>;
};


export type QueryDomain09LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain10Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain10ListArgs = {
  filter?: InputMaybe<Domain10FilterInput>;
};


export type QueryDomain10LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain11Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain11ListArgs = {
  filter?: InputMaybe<Domain11FilterInput>;
};


export type QueryDomain11LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain12Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain12ListArgs = {
  filter?: InputMaybe<Domain12FilterInput>;
};


export type QueryDomain12LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain13Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain13ListArgs = {
  filter?: InputMaybe<Domain13FilterInput>;
};


export type QueryDomain13LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain14Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain14ListArgs = {
  filter?: InputMaybe<Domain14FilterInput>;
};


export type QueryDomain14LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain15Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain15ListArgs = {
  filter?: InputMaybe<Domain15FilterInput>;
};


export type QueryDomain15LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain16Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain16ListArgs = {
  filter?: InputMaybe<Domain16FilterInput>;
};


export type QueryDomain16LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain17Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain17ListArgs = {
  filter?: InputMaybe<Domain17FilterInput>;
};


export type QueryDomain17LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain18Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain18ListArgs = {
  filter?: InputMaybe<Domain18FilterInput>;
};


export type QueryDomain18LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain19Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain19ListArgs = {
  filter?: InputMaybe<Domain19FilterInput>;
};


export type QueryDomain19LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain20Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain20ListArgs = {
  filter?: InputMaybe<Domain20FilterInput>;
};


export type QueryDomain20LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain21Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain21ListArgs = {
  filter?: InputMaybe<Domain21FilterInput>;
};


export type QueryDomain21LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain22Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain22ListArgs = {
  filter?: InputMaybe<Domain22FilterInput>;
};


export type QueryDomain22LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain23Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain23ListArgs = {
  filter?: InputMaybe<Domain23FilterInput>;
};


export type QueryDomain23LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain24Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain24ListArgs = {
  filter?: InputMaybe<Domain24FilterInput>;
};


export type QueryDomain24LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain25Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain25ListArgs = {
  filter?: InputMaybe<Domain25FilterInput>;
};


export type QueryDomain25LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain26Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain26ListArgs = {
  filter?: InputMaybe<Domain26FilterInput>;
};


export type QueryDomain26LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain27Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain27ListArgs = {
  filter?: InputMaybe<Domain27FilterInput>;
};


export type QueryDomain27LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain28Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain28ListArgs = {
  filter?: InputMaybe<Domain28FilterInput>;
};


export type QueryDomain28LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain29Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain29ListArgs = {
  filter?: InputMaybe<Domain29FilterInput>;
};


export type QueryDomain29LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain30Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain30ListArgs = {
  filter?: InputMaybe<Domain30FilterInput>;
};


export type QueryDomain30LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain31Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain31ListArgs = {
  filter?: InputMaybe<Domain31FilterInput>;
};


export type QueryDomain31LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain32Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain32ListArgs = {
  filter?: InputMaybe<Domain32FilterInput>;
};


export type QueryDomain32LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain33Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain33ListArgs = {
  filter?: InputMaybe<Domain33FilterInput>;
};


export type QueryDomain33LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain34Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain34ListArgs = {
  filter?: InputMaybe<Domain34FilterInput>;
};


export type QueryDomain34LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain35Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain35ListArgs = {
  filter?: InputMaybe<Domain35FilterInput>;
};


export type QueryDomain35LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain36Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain36ListArgs = {
  filter?: InputMaybe<Domain36FilterInput>;
};


export type QueryDomain36LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain37Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain37ListArgs = {
  filter?: InputMaybe<Domain37FilterInput>;
};


export type QueryDomain37LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain38Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain38ListArgs = {
  filter?: InputMaybe<Domain38FilterInput>;
};


export type QueryDomain38LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain39Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain39ListArgs = {
  filter?: InputMaybe<Domain39FilterInput>;
};


export type QueryDomain39LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain40Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain40ListArgs = {
  filter?: InputMaybe<Domain40FilterInput>;
};


export type QueryDomain40LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain41Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain41ListArgs = {
  filter?: InputMaybe<Domain41FilterInput>;
};


export type QueryDomain41LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain42Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain42ListArgs = {
  filter?: InputMaybe<Domain42FilterInput>;
};


export type QueryDomain42LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain43Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain43ListArgs = {
  filter?: InputMaybe<Domain43FilterInput>;
};


export type QueryDomain43LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain44Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain44ListArgs = {
  filter?: InputMaybe<Domain44FilterInput>;
};


export type QueryDomain44LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain45Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain45ListArgs = {
  filter?: InputMaybe<Domain45FilterInput>;
};


export type QueryDomain45LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain46Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain46ListArgs = {
  filter?: InputMaybe<Domain46FilterInput>;
};


export type QueryDomain46LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain47Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain47ListArgs = {
  filter?: InputMaybe<Domain47FilterInput>;
};


export type QueryDomain47LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain48Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain48ListArgs = {
  filter?: InputMaybe<Domain48FilterInput>;
};


export type QueryDomain48LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain49Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain49ListArgs = {
  filter?: InputMaybe<Domain49FilterInput>;
};


export type QueryDomain49LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain50Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain50ListArgs = {
  filter?: InputMaybe<Domain50FilterInput>;
};


export type QueryDomain50LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain51Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain51ListArgs = {
  filter?: InputMaybe<Domain51FilterInput>;
};


export type QueryDomain51LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain52Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain52ListArgs = {
  filter?: InputMaybe<Domain52FilterInput>;
};


export type QueryDomain52LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain53Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain53ListArgs = {
  filter?: InputMaybe<Domain53FilterInput>;
};


export type QueryDomain53LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain54Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain54ListArgs = {
  filter?: InputMaybe<Domain54FilterInput>;
};


export type QueryDomain54LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain55Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain55ListArgs = {
  filter?: InputMaybe<Domain55FilterInput>;
};


export type QueryDomain55LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain56Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain56ListArgs = {
  filter?: InputMaybe<Domain56FilterInput>;
};


export type QueryDomain56LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain57Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain57ListArgs = {
  filter?: InputMaybe<Domain57FilterInput>;
};


export type QueryDomain57LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain58Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain58ListArgs = {
  filter?: InputMaybe<Domain58FilterInput>;
};


export type QueryDomain58LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain59Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain59ListArgs = {
  filter?: InputMaybe<Domain59FilterInput>;
};


export type QueryDomain59LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain60Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain60ListArgs = {
  filter?: InputMaybe<Domain60FilterInput>;
};


export type QueryDomain60LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDomain61Args = {
  id: Scalars['ID']['input'];
};


export type QueryDomain61ListArgs = {
  filter?: InputMaybe<Domain61FilterInput>;
};


export type QueryDomain61LookupArgs = {
  id: Scalars['ID']['input'];
};


export type QueryNodeArgs = {
  id: Scalars['ID']['input'];
};

export type Subscription = {
  __typename?: 'Subscription';
  domain01Changed: Domain01Event;
  domain02Changed: Domain02Event;
  domain03Changed: Domain03Event;
  domain04Changed: Domain04Event;
  domain05Changed: Domain05Event;
  domain06Changed: Domain06Event;
  domain07Changed: Domain07Event;
  domain08Changed: Domain08Event;
  domain09Changed: Domain09Event;
  domain10Changed: Domain10Event;
  domain11Changed: Domain11Event;
  domain12Changed: Domain12Event;
  domain13Changed: Domain13Event;
  domain14Changed: Domain14Event;
  domain15Changed: Domain15Event;
  domain16Changed: Domain16Event;
  domain17Changed: Domain17Event;
  domain18Changed: Domain18Event;
  domain19Changed: Domain19Event;
  domain20Changed: Domain20Event;
};


export type SubscriptionDomain01ChangedArgs = {
  id: Scalars['ID']['input'];
};


export type SubscriptionDomain02ChangedArgs = {
  id: Scalars['ID']['input'];
};


export type SubscriptionDomain03ChangedArgs = {
  id: Scalars['ID']['input'];
};


export type SubscriptionDomain04ChangedArgs = {
  id: Scalars['ID']['input'];
};


export type SubscriptionDomain05ChangedArgs = {
  id: Scalars['ID']['input'];
};


export type SubscriptionDomain06ChangedArgs = {
  id: Scalars['ID']['input'];
};


export type SubscriptionDomain07ChangedArgs = {
  id: Scalars['ID']['input'];
};


export type SubscriptionDomain08ChangedArgs = {
  id: Scalars['ID']['input'];
};


export type SubscriptionDomain09ChangedArgs = {
  id: Scalars['ID']['input'];
};


export type SubscriptionDomain10ChangedArgs = {
  id: Scalars['ID']['input'];
};


export type SubscriptionDomain11ChangedArgs = {
  id: Scalars['ID']['input'];
};


export type SubscriptionDomain12ChangedArgs = {
  id: Scalars['ID']['input'];
};


export type SubscriptionDomain13ChangedArgs = {
  id: Scalars['ID']['input'];
};


export type SubscriptionDomain14ChangedArgs = {
  id: Scalars['ID']['input'];
};


export type SubscriptionDomain15ChangedArgs = {
  id: Scalars['ID']['input'];
};


export type SubscriptionDomain16ChangedArgs = {
  id: Scalars['ID']['input'];
};


export type SubscriptionDomain17ChangedArgs = {
  id: Scalars['ID']['input'];
};


export type SubscriptionDomain18ChangedArgs = {
  id: Scalars['ID']['input'];
};


export type SubscriptionDomain19ChangedArgs = {
  id: Scalars['ID']['input'];
};


export type SubscriptionDomain20ChangedArgs = {
  id: Scalars['ID']['input'];
};

export type WithIndex<TObject> = TObject & Record<string, any>;
export type ResolversObject<TObject> = WithIndex<TObject>;

export type ResolverTypeWrapper<T> = Promise<T> | T;


export type ResolverWithResolve<TResult, TParent, TContext, TArgs> = {
  resolve: ResolverFn<TResult, TParent, TContext, TArgs>;
};
export type Resolver<TResult, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> = ResolverFn<TResult, TParent, TContext, TArgs> | ResolverWithResolve<TResult, TParent, TContext, TArgs>;

export type ResolverFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => Promise<TResult> | TResult;

export type SubscriptionSubscribeFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => AsyncIterable<TResult> | Promise<AsyncIterable<TResult>>;

export type SubscriptionResolveFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;

export interface SubscriptionSubscriberObject<TResult, TKey extends string, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<{ [key in TKey]: TResult }, TParent, TContext, TArgs>;
  resolve?: SubscriptionResolveFn<TResult, { [key in TKey]: TResult }, TContext, TArgs>;
}

export interface SubscriptionResolverObject<TResult, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<any, TParent, TContext, TArgs>;
  resolve: SubscriptionResolveFn<TResult, any, TContext, TArgs>;
}

export type SubscriptionObject<TResult, TKey extends string, TParent, TContext, TArgs> =
  | SubscriptionSubscriberObject<TResult, TKey, TParent, TContext, TArgs>
  | SubscriptionResolverObject<TResult, TParent, TContext, TArgs>;

export type SubscriptionResolver<TResult, TKey extends string, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> =
  | ((...args: any[]) => SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>)
  | SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>;

export type TypeResolveFn<TTypes, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>> = (
  parent: TParent,
  context: TContext,
  info: GraphQLResolveInfo
) => Maybe<TTypes> | Promise<Maybe<TTypes>>;

export type IsTypeOfResolverFn<T = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>> = (obj: T, context: TContext, info: GraphQLResolveInfo) => boolean | Promise<boolean>;

export type NextResolverFn<T> = () => Promise<T>;

export type DirectiveResolverFn<TResult = Record<PropertyKey, never>, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> = (
  next: NextResolverFn<TResult>,
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;



/** Mapping of union types */
export type ResolversUnionTypes<_RefType extends Record<string, unknown>> = ResolversObject<{
  Domain01Result:
    | ( Domain01Entity )
    | ( Domain01Event )
  ;
  Domain02Result:
    | ( Domain02Entity )
    | ( Domain02Event )
  ;
  Domain03Result:
    | ( Domain03Entity )
    | ( Domain03Event )
  ;
  Domain04Result:
    | ( Domain04Entity )
    | ( Domain04Event )
  ;
  Domain05Result:
    | ( Domain05Entity )
    | ( Domain05Event )
  ;
  Domain06Result:
    | ( Domain06Entity )
    | ( Domain06Event )
  ;
  Domain07Result:
    | ( Domain07Entity )
    | ( Domain07Event )
  ;
  Domain08Result:
    | ( Domain08Entity )
    | ( Domain08Event )
  ;
  Domain09Result:
    | ( Domain09Entity )
    | ( Domain09Event )
  ;
  Domain10Result:
    | ( Domain10Entity )
    | ( Domain10Event )
  ;
  Domain11Result:
    | ( Domain11Entity )
    | ( Domain11Event )
  ;
  Domain12Result:
    | ( Domain12Entity )
    | ( Domain12Event )
  ;
  Domain13Result:
    | ( Domain13Entity )
    | ( Domain13Event )
  ;
  Domain14Result:
    | ( Domain14Entity )
    | ( Domain14Event )
  ;
  Domain15Result:
    | ( Domain15Entity )
    | ( Domain15Event )
  ;
  Domain16Result:
    | ( Domain16Entity )
    | ( Domain16Event )
  ;
  Domain17Result:
    | ( Domain17Entity )
    | ( Domain17Event )
  ;
  Domain18Result:
    | ( Domain18Entity )
    | ( Domain18Event )
  ;
  Domain19Result:
    | ( Domain19Entity )
    | ( Domain19Event )
  ;
  Domain20Result:
    | ( Domain20Entity )
    | ( Domain20Event )
  ;
  Domain21Result:
    | ( Domain21Entity )
    | ( Domain21Event )
  ;
  Domain22Result:
    | ( Domain22Entity )
    | ( Domain22Event )
  ;
  Domain23Result:
    | ( Domain23Entity )
    | ( Domain23Event )
  ;
  Domain24Result:
    | ( Domain24Entity )
    | ( Domain24Event )
  ;
  Domain25Result:
    | ( Domain25Entity )
    | ( Domain25Event )
  ;
  Domain26Result:
    | ( Domain26Entity )
    | ( Domain26Event )
  ;
  Domain27Result:
    | ( Domain27Entity )
    | ( Domain27Event )
  ;
  Domain28Result:
    | ( Domain28Entity )
    | ( Domain28Event )
  ;
  Domain29Result:
    | ( Domain29Entity )
    | ( Domain29Event )
  ;
  Domain30Result:
    | ( Domain30Entity )
    | ( Domain30Event )
  ;
  Domain31Result:
    | ( Domain31Entity )
    | ( Domain31Event )
  ;
  Domain32Result:
    | ( Domain32Entity )
    | ( Domain32Event )
  ;
  Domain33Result:
    | ( Domain33Entity )
    | ( Domain33Event )
  ;
  Domain34Result:
    | ( Domain34Entity )
    | ( Domain34Event )
  ;
  Domain35Result:
    | ( Domain35Entity )
    | ( Domain35Event )
  ;
  Domain36Result:
    | ( Domain36Entity )
    | ( Domain36Event )
  ;
  Domain37Result:
    | ( Domain37Entity )
    | ( Domain37Event )
  ;
  Domain38Result:
    | ( Domain38Entity )
    | ( Domain38Event )
  ;
  Domain39Result:
    | ( Domain39Entity )
    | ( Domain39Event )
  ;
  Domain40Result:
    | ( Domain40Entity )
    | ( Domain40Event )
  ;
  Domain41Result:
    | ( Domain41Entity )
    | ( Domain41Event )
  ;
  Domain42Result:
    | ( Domain42Entity )
    | ( Domain42Event )
  ;
  Domain43Result:
    | ( Domain43Entity )
    | ( Domain43Event )
  ;
  Domain44Result:
    | ( Domain44Entity )
    | ( Domain44Event )
  ;
  Domain45Result:
    | ( Domain45Entity )
    | ( Domain45Event )
  ;
  Domain46Result:
    | ( Domain46Entity )
    | ( Domain46Event )
  ;
  Domain47Result:
    | ( Domain47Entity )
    | ( Domain47Event )
  ;
  Domain48Result:
    | ( Domain48Entity )
    | ( Domain48Event )
  ;
  Domain49Result:
    | ( Domain49Entity )
    | ( Domain49Event )
  ;
  Domain50Result:
    | ( Domain50Entity )
    | ( Domain50Event )
  ;
  Domain51Result:
    | ( Domain51Entity )
    | ( Domain51Event )
  ;
  Domain52Result:
    | ( Domain52Entity )
    | ( Domain52Event )
  ;
  Domain53Result:
    | ( Domain53Entity )
    | ( Domain53Event )
  ;
  Domain54Result:
    | ( Domain54Entity )
    | ( Domain54Event )
  ;
  Domain55Result:
    | ( Domain55Entity )
    | ( Domain55Event )
  ;
  Domain56Result:
    | ( Domain56Entity )
    | ( Domain56Event )
  ;
  Domain57Result:
    | ( Domain57Entity )
    | ( Domain57Event )
  ;
  Domain58Result:
    | ( Domain58Entity )
    | ( Domain58Event )
  ;
  Domain59Result:
    | ( Domain59Entity )
    | ( Domain59Event )
  ;
  Domain60Result:
    | ( Domain60Entity )
    | ( Domain60Event )
  ;
  Domain61Result:
    | ( Domain61Entity )
    | ( Domain61Event )
  ;
}>;

/** Mapping of interface types */
export type ResolversInterfaceTypes<_RefType extends Record<string, unknown>> = ResolversObject<{
  Node:
    | ( Domain01Entity )
    | ( Domain02Entity )
    | ( Domain03Entity )
    | ( Domain04Entity )
    | ( Domain05Entity )
    | ( Domain06Entity )
    | ( Domain07Entity )
    | ( Domain08Entity )
    | ( Domain09Entity )
    | ( Domain10Entity )
    | ( Domain11Entity )
    | ( Domain12Entity )
    | ( Domain13Entity )
    | ( Domain14Entity )
    | ( Domain15Entity )
    | ( Domain16Entity )
    | ( Domain17Entity )
    | ( Domain18Entity )
    | ( Domain19Entity )
    | ( Domain20Entity )
    | ( Domain21Entity )
    | ( Domain22Entity )
    | ( Domain23Entity )
    | ( Domain24Entity )
    | ( Domain25Entity )
    | ( Domain26Entity )
    | ( Domain27Entity )
    | ( Domain28Entity )
    | ( Domain29Entity )
    | ( Domain30Entity )
    | ( Domain31Entity )
    | ( Domain32Entity )
    | ( Domain33Entity )
    | ( Domain34Entity )
    | ( Domain35Entity )
    | ( Domain36Entity )
    | ( Domain37Entity )
    | ( Domain38Entity )
    | ( Domain39Entity )
    | ( Domain40Entity )
    | ( Domain41Entity )
    | ( Domain42Entity )
    | ( Domain43Entity )
    | ( Domain44Entity )
    | ( Domain45Entity )
    | ( Domain46Entity )
    | ( Domain47Entity )
    | ( Domain48Entity )
    | ( Domain49Entity )
    | ( Domain50Entity )
    | ( Domain51Entity )
    | ( Domain52Entity )
    | ( Domain53Entity )
    | ( Domain54Entity )
    | ( Domain55Entity )
    | ( Domain56Entity )
    | ( Domain57Entity )
    | ( Domain58Entity )
    | ( Domain59Entity )
    | ( Domain60Entity )
    | ( Domain61Entity )
  ;
}>;

/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = ResolversObject<{
  AuditMeta: ResolverTypeWrapper<AuditMeta>;
  BatchStats: ResolverTypeWrapper<BatchStats>;
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  DateTime: ResolverTypeWrapper<Scalars['DateTime']['output']>;
  Decimal: ResolverTypeWrapper<Scalars['Decimal']['output']>;
  Domain01Connection: ResolverTypeWrapper<Domain01Connection>;
  Domain01CreateInput: Domain01CreateInput;
  Domain01Edge: ResolverTypeWrapper<Domain01Edge>;
  Domain01Entity: ResolverTypeWrapper<Domain01Entity>;
  Domain01Event: ResolverTypeWrapper<Domain01Event>;
  Domain01FilterInput: Domain01FilterInput;
  Domain01Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain01Result']>;
  Domain01Status: Domain01Status;
  Domain02Connection: ResolverTypeWrapper<Domain02Connection>;
  Domain02CreateInput: Domain02CreateInput;
  Domain02Edge: ResolverTypeWrapper<Domain02Edge>;
  Domain02Entity: ResolverTypeWrapper<Domain02Entity>;
  Domain02Event: ResolverTypeWrapper<Domain02Event>;
  Domain02FilterInput: Domain02FilterInput;
  Domain02Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain02Result']>;
  Domain02Status: Domain02Status;
  Domain03Connection: ResolverTypeWrapper<Domain03Connection>;
  Domain03CreateInput: Domain03CreateInput;
  Domain03Edge: ResolverTypeWrapper<Domain03Edge>;
  Domain03Entity: ResolverTypeWrapper<Domain03Entity>;
  Domain03Event: ResolverTypeWrapper<Domain03Event>;
  Domain03FilterInput: Domain03FilterInput;
  Domain03Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain03Result']>;
  Domain03Status: Domain03Status;
  Domain04Connection: ResolverTypeWrapper<Domain04Connection>;
  Domain04CreateInput: Domain04CreateInput;
  Domain04Edge: ResolverTypeWrapper<Domain04Edge>;
  Domain04Entity: ResolverTypeWrapper<Domain04Entity>;
  Domain04Event: ResolverTypeWrapper<Domain04Event>;
  Domain04FilterInput: Domain04FilterInput;
  Domain04Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain04Result']>;
  Domain04Status: Domain04Status;
  Domain05Connection: ResolverTypeWrapper<Domain05Connection>;
  Domain05CreateInput: Domain05CreateInput;
  Domain05Edge: ResolverTypeWrapper<Domain05Edge>;
  Domain05Entity: ResolverTypeWrapper<Domain05Entity>;
  Domain05Event: ResolverTypeWrapper<Domain05Event>;
  Domain05FilterInput: Domain05FilterInput;
  Domain05Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain05Result']>;
  Domain05Status: Domain05Status;
  Domain06Connection: ResolverTypeWrapper<Domain06Connection>;
  Domain06CreateInput: Domain06CreateInput;
  Domain06Edge: ResolverTypeWrapper<Domain06Edge>;
  Domain06Entity: ResolverTypeWrapper<Domain06Entity>;
  Domain06Event: ResolverTypeWrapper<Domain06Event>;
  Domain06FilterInput: Domain06FilterInput;
  Domain06Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain06Result']>;
  Domain06Status: Domain06Status;
  Domain07Connection: ResolverTypeWrapper<Domain07Connection>;
  Domain07CreateInput: Domain07CreateInput;
  Domain07Edge: ResolverTypeWrapper<Domain07Edge>;
  Domain07Entity: ResolverTypeWrapper<Domain07Entity>;
  Domain07Event: ResolverTypeWrapper<Domain07Event>;
  Domain07FilterInput: Domain07FilterInput;
  Domain07Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain07Result']>;
  Domain07Status: Domain07Status;
  Domain08Connection: ResolverTypeWrapper<Domain08Connection>;
  Domain08CreateInput: Domain08CreateInput;
  Domain08Edge: ResolverTypeWrapper<Domain08Edge>;
  Domain08Entity: ResolverTypeWrapper<Domain08Entity>;
  Domain08Event: ResolverTypeWrapper<Domain08Event>;
  Domain08FilterInput: Domain08FilterInput;
  Domain08Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain08Result']>;
  Domain08Status: Domain08Status;
  Domain09Connection: ResolverTypeWrapper<Domain09Connection>;
  Domain09CreateInput: Domain09CreateInput;
  Domain09Edge: ResolverTypeWrapper<Domain09Edge>;
  Domain09Entity: ResolverTypeWrapper<Domain09Entity>;
  Domain09Event: ResolverTypeWrapper<Domain09Event>;
  Domain09FilterInput: Domain09FilterInput;
  Domain09Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain09Result']>;
  Domain09Status: Domain09Status;
  Domain10Connection: ResolverTypeWrapper<Domain10Connection>;
  Domain10CreateInput: Domain10CreateInput;
  Domain10Edge: ResolverTypeWrapper<Domain10Edge>;
  Domain10Entity: ResolverTypeWrapper<Domain10Entity>;
  Domain10Event: ResolverTypeWrapper<Domain10Event>;
  Domain10FilterInput: Domain10FilterInput;
  Domain10Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain10Result']>;
  Domain10Status: Domain10Status;
  Domain11Connection: ResolverTypeWrapper<Domain11Connection>;
  Domain11CreateInput: Domain11CreateInput;
  Domain11Edge: ResolverTypeWrapper<Domain11Edge>;
  Domain11Entity: ResolverTypeWrapper<Domain11Entity>;
  Domain11Event: ResolverTypeWrapper<Domain11Event>;
  Domain11FilterInput: Domain11FilterInput;
  Domain11Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain11Result']>;
  Domain11Status: Domain11Status;
  Domain12Connection: ResolverTypeWrapper<Domain12Connection>;
  Domain12CreateInput: Domain12CreateInput;
  Domain12Edge: ResolverTypeWrapper<Domain12Edge>;
  Domain12Entity: ResolverTypeWrapper<Domain12Entity>;
  Domain12Event: ResolverTypeWrapper<Domain12Event>;
  Domain12FilterInput: Domain12FilterInput;
  Domain12Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain12Result']>;
  Domain12Status: Domain12Status;
  Domain13Connection: ResolverTypeWrapper<Domain13Connection>;
  Domain13CreateInput: Domain13CreateInput;
  Domain13Edge: ResolverTypeWrapper<Domain13Edge>;
  Domain13Entity: ResolverTypeWrapper<Domain13Entity>;
  Domain13Event: ResolverTypeWrapper<Domain13Event>;
  Domain13FilterInput: Domain13FilterInput;
  Domain13Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain13Result']>;
  Domain13Status: Domain13Status;
  Domain14Connection: ResolverTypeWrapper<Domain14Connection>;
  Domain14CreateInput: Domain14CreateInput;
  Domain14Edge: ResolverTypeWrapper<Domain14Edge>;
  Domain14Entity: ResolverTypeWrapper<Domain14Entity>;
  Domain14Event: ResolverTypeWrapper<Domain14Event>;
  Domain14FilterInput: Domain14FilterInput;
  Domain14Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain14Result']>;
  Domain14Status: Domain14Status;
  Domain15Connection: ResolverTypeWrapper<Domain15Connection>;
  Domain15CreateInput: Domain15CreateInput;
  Domain15Edge: ResolverTypeWrapper<Domain15Edge>;
  Domain15Entity: ResolverTypeWrapper<Domain15Entity>;
  Domain15Event: ResolverTypeWrapper<Domain15Event>;
  Domain15FilterInput: Domain15FilterInput;
  Domain15Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain15Result']>;
  Domain15Status: Domain15Status;
  Domain16Connection: ResolverTypeWrapper<Domain16Connection>;
  Domain16CreateInput: Domain16CreateInput;
  Domain16Edge: ResolverTypeWrapper<Domain16Edge>;
  Domain16Entity: ResolverTypeWrapper<Domain16Entity>;
  Domain16Event: ResolverTypeWrapper<Domain16Event>;
  Domain16FilterInput: Domain16FilterInput;
  Domain16Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain16Result']>;
  Domain16Status: Domain16Status;
  Domain17Connection: ResolverTypeWrapper<Domain17Connection>;
  Domain17CreateInput: Domain17CreateInput;
  Domain17Edge: ResolverTypeWrapper<Domain17Edge>;
  Domain17Entity: ResolverTypeWrapper<Domain17Entity>;
  Domain17Event: ResolverTypeWrapper<Domain17Event>;
  Domain17FilterInput: Domain17FilterInput;
  Domain17Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain17Result']>;
  Domain17Status: Domain17Status;
  Domain18Connection: ResolverTypeWrapper<Domain18Connection>;
  Domain18CreateInput: Domain18CreateInput;
  Domain18Edge: ResolverTypeWrapper<Domain18Edge>;
  Domain18Entity: ResolverTypeWrapper<Domain18Entity>;
  Domain18Event: ResolverTypeWrapper<Domain18Event>;
  Domain18FilterInput: Domain18FilterInput;
  Domain18Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain18Result']>;
  Domain18Status: Domain18Status;
  Domain19Connection: ResolverTypeWrapper<Domain19Connection>;
  Domain19CreateInput: Domain19CreateInput;
  Domain19Edge: ResolverTypeWrapper<Domain19Edge>;
  Domain19Entity: ResolverTypeWrapper<Domain19Entity>;
  Domain19Event: ResolverTypeWrapper<Domain19Event>;
  Domain19FilterInput: Domain19FilterInput;
  Domain19Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain19Result']>;
  Domain19Status: Domain19Status;
  Domain20Connection: ResolverTypeWrapper<Domain20Connection>;
  Domain20CreateInput: Domain20CreateInput;
  Domain20Edge: ResolverTypeWrapper<Domain20Edge>;
  Domain20Entity: ResolverTypeWrapper<Domain20Entity>;
  Domain20Event: ResolverTypeWrapper<Domain20Event>;
  Domain20FilterInput: Domain20FilterInput;
  Domain20Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain20Result']>;
  Domain20Status: Domain20Status;
  Domain21Connection: ResolverTypeWrapper<Domain21Connection>;
  Domain21CreateInput: Domain21CreateInput;
  Domain21Edge: ResolverTypeWrapper<Domain21Edge>;
  Domain21Entity: ResolverTypeWrapper<Domain21Entity>;
  Domain21Event: ResolverTypeWrapper<Domain21Event>;
  Domain21FilterInput: Domain21FilterInput;
  Domain21Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain21Result']>;
  Domain21Status: Domain21Status;
  Domain22Connection: ResolverTypeWrapper<Domain22Connection>;
  Domain22CreateInput: Domain22CreateInput;
  Domain22Edge: ResolverTypeWrapper<Domain22Edge>;
  Domain22Entity: ResolverTypeWrapper<Domain22Entity>;
  Domain22Event: ResolverTypeWrapper<Domain22Event>;
  Domain22FilterInput: Domain22FilterInput;
  Domain22Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain22Result']>;
  Domain22Status: Domain22Status;
  Domain23Connection: ResolverTypeWrapper<Domain23Connection>;
  Domain23CreateInput: Domain23CreateInput;
  Domain23Edge: ResolverTypeWrapper<Domain23Edge>;
  Domain23Entity: ResolverTypeWrapper<Domain23Entity>;
  Domain23Event: ResolverTypeWrapper<Domain23Event>;
  Domain23FilterInput: Domain23FilterInput;
  Domain23Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain23Result']>;
  Domain23Status: Domain23Status;
  Domain24Connection: ResolverTypeWrapper<Domain24Connection>;
  Domain24CreateInput: Domain24CreateInput;
  Domain24Edge: ResolverTypeWrapper<Domain24Edge>;
  Domain24Entity: ResolverTypeWrapper<Domain24Entity>;
  Domain24Event: ResolverTypeWrapper<Domain24Event>;
  Domain24FilterInput: Domain24FilterInput;
  Domain24Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain24Result']>;
  Domain24Status: Domain24Status;
  Domain25Connection: ResolverTypeWrapper<Domain25Connection>;
  Domain25CreateInput: Domain25CreateInput;
  Domain25Edge: ResolverTypeWrapper<Domain25Edge>;
  Domain25Entity: ResolverTypeWrapper<Domain25Entity>;
  Domain25Event: ResolverTypeWrapper<Domain25Event>;
  Domain25FilterInput: Domain25FilterInput;
  Domain25Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain25Result']>;
  Domain25Status: Domain25Status;
  Domain26Connection: ResolverTypeWrapper<Domain26Connection>;
  Domain26CreateInput: Domain26CreateInput;
  Domain26Edge: ResolverTypeWrapper<Domain26Edge>;
  Domain26Entity: ResolverTypeWrapper<Domain26Entity>;
  Domain26Event: ResolverTypeWrapper<Domain26Event>;
  Domain26FilterInput: Domain26FilterInput;
  Domain26Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain26Result']>;
  Domain26Status: Domain26Status;
  Domain27Connection: ResolverTypeWrapper<Domain27Connection>;
  Domain27CreateInput: Domain27CreateInput;
  Domain27Edge: ResolverTypeWrapper<Domain27Edge>;
  Domain27Entity: ResolverTypeWrapper<Domain27Entity>;
  Domain27Event: ResolverTypeWrapper<Domain27Event>;
  Domain27FilterInput: Domain27FilterInput;
  Domain27Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain27Result']>;
  Domain27Status: Domain27Status;
  Domain28Connection: ResolverTypeWrapper<Domain28Connection>;
  Domain28CreateInput: Domain28CreateInput;
  Domain28Edge: ResolverTypeWrapper<Domain28Edge>;
  Domain28Entity: ResolverTypeWrapper<Domain28Entity>;
  Domain28Event: ResolverTypeWrapper<Domain28Event>;
  Domain28FilterInput: Domain28FilterInput;
  Domain28Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain28Result']>;
  Domain28Status: Domain28Status;
  Domain29Connection: ResolverTypeWrapper<Domain29Connection>;
  Domain29CreateInput: Domain29CreateInput;
  Domain29Edge: ResolverTypeWrapper<Domain29Edge>;
  Domain29Entity: ResolverTypeWrapper<Domain29Entity>;
  Domain29Event: ResolverTypeWrapper<Domain29Event>;
  Domain29FilterInput: Domain29FilterInput;
  Domain29Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain29Result']>;
  Domain29Status: Domain29Status;
  Domain30Connection: ResolverTypeWrapper<Domain30Connection>;
  Domain30CreateInput: Domain30CreateInput;
  Domain30Edge: ResolverTypeWrapper<Domain30Edge>;
  Domain30Entity: ResolverTypeWrapper<Domain30Entity>;
  Domain30Event: ResolverTypeWrapper<Domain30Event>;
  Domain30FilterInput: Domain30FilterInput;
  Domain30Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain30Result']>;
  Domain30Status: Domain30Status;
  Domain31Connection: ResolverTypeWrapper<Domain31Connection>;
  Domain31CreateInput: Domain31CreateInput;
  Domain31Edge: ResolverTypeWrapper<Domain31Edge>;
  Domain31Entity: ResolverTypeWrapper<Domain31Entity>;
  Domain31Event: ResolverTypeWrapper<Domain31Event>;
  Domain31FilterInput: Domain31FilterInput;
  Domain31Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain31Result']>;
  Domain31Status: Domain31Status;
  Domain32Connection: ResolverTypeWrapper<Domain32Connection>;
  Domain32CreateInput: Domain32CreateInput;
  Domain32Edge: ResolverTypeWrapper<Domain32Edge>;
  Domain32Entity: ResolverTypeWrapper<Domain32Entity>;
  Domain32Event: ResolverTypeWrapper<Domain32Event>;
  Domain32FilterInput: Domain32FilterInput;
  Domain32Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain32Result']>;
  Domain32Status: Domain32Status;
  Domain33Connection: ResolverTypeWrapper<Domain33Connection>;
  Domain33CreateInput: Domain33CreateInput;
  Domain33Edge: ResolverTypeWrapper<Domain33Edge>;
  Domain33Entity: ResolverTypeWrapper<Domain33Entity>;
  Domain33Event: ResolverTypeWrapper<Domain33Event>;
  Domain33FilterInput: Domain33FilterInput;
  Domain33Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain33Result']>;
  Domain33Status: Domain33Status;
  Domain34Connection: ResolverTypeWrapper<Domain34Connection>;
  Domain34CreateInput: Domain34CreateInput;
  Domain34Edge: ResolverTypeWrapper<Domain34Edge>;
  Domain34Entity: ResolverTypeWrapper<Domain34Entity>;
  Domain34Event: ResolverTypeWrapper<Domain34Event>;
  Domain34FilterInput: Domain34FilterInput;
  Domain34Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain34Result']>;
  Domain34Status: Domain34Status;
  Domain35Connection: ResolverTypeWrapper<Domain35Connection>;
  Domain35CreateInput: Domain35CreateInput;
  Domain35Edge: ResolverTypeWrapper<Domain35Edge>;
  Domain35Entity: ResolverTypeWrapper<Domain35Entity>;
  Domain35Event: ResolverTypeWrapper<Domain35Event>;
  Domain35FilterInput: Domain35FilterInput;
  Domain35Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain35Result']>;
  Domain35Status: Domain35Status;
  Domain36Connection: ResolverTypeWrapper<Domain36Connection>;
  Domain36CreateInput: Domain36CreateInput;
  Domain36Edge: ResolverTypeWrapper<Domain36Edge>;
  Domain36Entity: ResolverTypeWrapper<Domain36Entity>;
  Domain36Event: ResolverTypeWrapper<Domain36Event>;
  Domain36FilterInput: Domain36FilterInput;
  Domain36Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain36Result']>;
  Domain36Status: Domain36Status;
  Domain37Connection: ResolverTypeWrapper<Domain37Connection>;
  Domain37CreateInput: Domain37CreateInput;
  Domain37Edge: ResolverTypeWrapper<Domain37Edge>;
  Domain37Entity: ResolverTypeWrapper<Domain37Entity>;
  Domain37Event: ResolverTypeWrapper<Domain37Event>;
  Domain37FilterInput: Domain37FilterInput;
  Domain37Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain37Result']>;
  Domain37Status: Domain37Status;
  Domain38Connection: ResolverTypeWrapper<Domain38Connection>;
  Domain38CreateInput: Domain38CreateInput;
  Domain38Edge: ResolverTypeWrapper<Domain38Edge>;
  Domain38Entity: ResolverTypeWrapper<Domain38Entity>;
  Domain38Event: ResolverTypeWrapper<Domain38Event>;
  Domain38FilterInput: Domain38FilterInput;
  Domain38Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain38Result']>;
  Domain38Status: Domain38Status;
  Domain39Connection: ResolverTypeWrapper<Domain39Connection>;
  Domain39CreateInput: Domain39CreateInput;
  Domain39Edge: ResolverTypeWrapper<Domain39Edge>;
  Domain39Entity: ResolverTypeWrapper<Domain39Entity>;
  Domain39Event: ResolverTypeWrapper<Domain39Event>;
  Domain39FilterInput: Domain39FilterInput;
  Domain39Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain39Result']>;
  Domain39Status: Domain39Status;
  Domain40Connection: ResolverTypeWrapper<Domain40Connection>;
  Domain40CreateInput: Domain40CreateInput;
  Domain40Edge: ResolverTypeWrapper<Domain40Edge>;
  Domain40Entity: ResolverTypeWrapper<Domain40Entity>;
  Domain40Event: ResolverTypeWrapper<Domain40Event>;
  Domain40FilterInput: Domain40FilterInput;
  Domain40Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain40Result']>;
  Domain40Status: Domain40Status;
  Domain41Connection: ResolverTypeWrapper<Domain41Connection>;
  Domain41CreateInput: Domain41CreateInput;
  Domain41Edge: ResolverTypeWrapper<Domain41Edge>;
  Domain41Entity: ResolverTypeWrapper<Domain41Entity>;
  Domain41Event: ResolverTypeWrapper<Domain41Event>;
  Domain41FilterInput: Domain41FilterInput;
  Domain41Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain41Result']>;
  Domain41Status: Domain41Status;
  Domain42Connection: ResolverTypeWrapper<Domain42Connection>;
  Domain42CreateInput: Domain42CreateInput;
  Domain42Edge: ResolverTypeWrapper<Domain42Edge>;
  Domain42Entity: ResolverTypeWrapper<Domain42Entity>;
  Domain42Event: ResolverTypeWrapper<Domain42Event>;
  Domain42FilterInput: Domain42FilterInput;
  Domain42Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain42Result']>;
  Domain42Status: Domain42Status;
  Domain43Connection: ResolverTypeWrapper<Domain43Connection>;
  Domain43CreateInput: Domain43CreateInput;
  Domain43Edge: ResolverTypeWrapper<Domain43Edge>;
  Domain43Entity: ResolverTypeWrapper<Domain43Entity>;
  Domain43Event: ResolverTypeWrapper<Domain43Event>;
  Domain43FilterInput: Domain43FilterInput;
  Domain43Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain43Result']>;
  Domain43Status: Domain43Status;
  Domain44Connection: ResolverTypeWrapper<Domain44Connection>;
  Domain44CreateInput: Domain44CreateInput;
  Domain44Edge: ResolverTypeWrapper<Domain44Edge>;
  Domain44Entity: ResolverTypeWrapper<Domain44Entity>;
  Domain44Event: ResolverTypeWrapper<Domain44Event>;
  Domain44FilterInput: Domain44FilterInput;
  Domain44Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain44Result']>;
  Domain44Status: Domain44Status;
  Domain45Connection: ResolverTypeWrapper<Domain45Connection>;
  Domain45CreateInput: Domain45CreateInput;
  Domain45Edge: ResolverTypeWrapper<Domain45Edge>;
  Domain45Entity: ResolverTypeWrapper<Domain45Entity>;
  Domain45Event: ResolverTypeWrapper<Domain45Event>;
  Domain45FilterInput: Domain45FilterInput;
  Domain45Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain45Result']>;
  Domain45Status: Domain45Status;
  Domain46Connection: ResolverTypeWrapper<Domain46Connection>;
  Domain46CreateInput: Domain46CreateInput;
  Domain46Edge: ResolverTypeWrapper<Domain46Edge>;
  Domain46Entity: ResolverTypeWrapper<Domain46Entity>;
  Domain46Event: ResolverTypeWrapper<Domain46Event>;
  Domain46FilterInput: Domain46FilterInput;
  Domain46Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain46Result']>;
  Domain46Status: Domain46Status;
  Domain47Connection: ResolverTypeWrapper<Domain47Connection>;
  Domain47CreateInput: Domain47CreateInput;
  Domain47Edge: ResolverTypeWrapper<Domain47Edge>;
  Domain47Entity: ResolverTypeWrapper<Domain47Entity>;
  Domain47Event: ResolverTypeWrapper<Domain47Event>;
  Domain47FilterInput: Domain47FilterInput;
  Domain47Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain47Result']>;
  Domain47Status: Domain47Status;
  Domain48Connection: ResolverTypeWrapper<Domain48Connection>;
  Domain48CreateInput: Domain48CreateInput;
  Domain48Edge: ResolverTypeWrapper<Domain48Edge>;
  Domain48Entity: ResolverTypeWrapper<Domain48Entity>;
  Domain48Event: ResolverTypeWrapper<Domain48Event>;
  Domain48FilterInput: Domain48FilterInput;
  Domain48Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain48Result']>;
  Domain48Status: Domain48Status;
  Domain49Connection: ResolverTypeWrapper<Domain49Connection>;
  Domain49CreateInput: Domain49CreateInput;
  Domain49Edge: ResolverTypeWrapper<Domain49Edge>;
  Domain49Entity: ResolverTypeWrapper<Domain49Entity>;
  Domain49Event: ResolverTypeWrapper<Domain49Event>;
  Domain49FilterInput: Domain49FilterInput;
  Domain49Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain49Result']>;
  Domain49Status: Domain49Status;
  Domain50Connection: ResolverTypeWrapper<Domain50Connection>;
  Domain50CreateInput: Domain50CreateInput;
  Domain50Edge: ResolverTypeWrapper<Domain50Edge>;
  Domain50Entity: ResolverTypeWrapper<Domain50Entity>;
  Domain50Event: ResolverTypeWrapper<Domain50Event>;
  Domain50FilterInput: Domain50FilterInput;
  Domain50Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain50Result']>;
  Domain50Status: Domain50Status;
  Domain51Connection: ResolverTypeWrapper<Domain51Connection>;
  Domain51CreateInput: Domain51CreateInput;
  Domain51Edge: ResolverTypeWrapper<Domain51Edge>;
  Domain51Entity: ResolverTypeWrapper<Domain51Entity>;
  Domain51Event: ResolverTypeWrapper<Domain51Event>;
  Domain51FilterInput: Domain51FilterInput;
  Domain51Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain51Result']>;
  Domain51Status: Domain51Status;
  Domain52Connection: ResolverTypeWrapper<Domain52Connection>;
  Domain52CreateInput: Domain52CreateInput;
  Domain52Edge: ResolverTypeWrapper<Domain52Edge>;
  Domain52Entity: ResolverTypeWrapper<Domain52Entity>;
  Domain52Event: ResolverTypeWrapper<Domain52Event>;
  Domain52FilterInput: Domain52FilterInput;
  Domain52Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain52Result']>;
  Domain52Status: Domain52Status;
  Domain53Connection: ResolverTypeWrapper<Domain53Connection>;
  Domain53CreateInput: Domain53CreateInput;
  Domain53Edge: ResolverTypeWrapper<Domain53Edge>;
  Domain53Entity: ResolverTypeWrapper<Domain53Entity>;
  Domain53Event: ResolverTypeWrapper<Domain53Event>;
  Domain53FilterInput: Domain53FilterInput;
  Domain53Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain53Result']>;
  Domain53Status: Domain53Status;
  Domain54Connection: ResolverTypeWrapper<Domain54Connection>;
  Domain54CreateInput: Domain54CreateInput;
  Domain54Edge: ResolverTypeWrapper<Domain54Edge>;
  Domain54Entity: ResolverTypeWrapper<Domain54Entity>;
  Domain54Event: ResolverTypeWrapper<Domain54Event>;
  Domain54FilterInput: Domain54FilterInput;
  Domain54Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain54Result']>;
  Domain54Status: Domain54Status;
  Domain55Connection: ResolverTypeWrapper<Domain55Connection>;
  Domain55CreateInput: Domain55CreateInput;
  Domain55Edge: ResolverTypeWrapper<Domain55Edge>;
  Domain55Entity: ResolverTypeWrapper<Domain55Entity>;
  Domain55Event: ResolverTypeWrapper<Domain55Event>;
  Domain55FilterInput: Domain55FilterInput;
  Domain55Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain55Result']>;
  Domain55Status: Domain55Status;
  Domain56Connection: ResolverTypeWrapper<Domain56Connection>;
  Domain56CreateInput: Domain56CreateInput;
  Domain56Edge: ResolverTypeWrapper<Domain56Edge>;
  Domain56Entity: ResolverTypeWrapper<Domain56Entity>;
  Domain56Event: ResolverTypeWrapper<Domain56Event>;
  Domain56FilterInput: Domain56FilterInput;
  Domain56Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain56Result']>;
  Domain56Status: Domain56Status;
  Domain57Connection: ResolverTypeWrapper<Domain57Connection>;
  Domain57CreateInput: Domain57CreateInput;
  Domain57Edge: ResolverTypeWrapper<Domain57Edge>;
  Domain57Entity: ResolverTypeWrapper<Domain57Entity>;
  Domain57Event: ResolverTypeWrapper<Domain57Event>;
  Domain57FilterInput: Domain57FilterInput;
  Domain57Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain57Result']>;
  Domain57Status: Domain57Status;
  Domain58Connection: ResolverTypeWrapper<Domain58Connection>;
  Domain58CreateInput: Domain58CreateInput;
  Domain58Edge: ResolverTypeWrapper<Domain58Edge>;
  Domain58Entity: ResolverTypeWrapper<Domain58Entity>;
  Domain58Event: ResolverTypeWrapper<Domain58Event>;
  Domain58FilterInput: Domain58FilterInput;
  Domain58Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain58Result']>;
  Domain58Status: Domain58Status;
  Domain59Connection: ResolverTypeWrapper<Domain59Connection>;
  Domain59CreateInput: Domain59CreateInput;
  Domain59Edge: ResolverTypeWrapper<Domain59Edge>;
  Domain59Entity: ResolverTypeWrapper<Domain59Entity>;
  Domain59Event: ResolverTypeWrapper<Domain59Event>;
  Domain59FilterInput: Domain59FilterInput;
  Domain59Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain59Result']>;
  Domain59Status: Domain59Status;
  Domain60Connection: ResolverTypeWrapper<Domain60Connection>;
  Domain60CreateInput: Domain60CreateInput;
  Domain60Edge: ResolverTypeWrapper<Domain60Edge>;
  Domain60Entity: ResolverTypeWrapper<Domain60Entity>;
  Domain60Event: ResolverTypeWrapper<Domain60Event>;
  Domain60FilterInput: Domain60FilterInput;
  Domain60Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain60Result']>;
  Domain60Status: Domain60Status;
  Domain61Connection: ResolverTypeWrapper<Domain61Connection>;
  Domain61CreateInput: Domain61CreateInput;
  Domain61Edge: ResolverTypeWrapper<Domain61Edge>;
  Domain61Entity: ResolverTypeWrapper<Domain61Entity>;
  Domain61Event: ResolverTypeWrapper<Domain61Event>;
  Domain61FilterInput: Domain61FilterInput;
  Domain61Result: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Domain61Result']>;
  Domain61Status: Domain61Status;
  Float: ResolverTypeWrapper<Scalars['Float']['output']>;
  HealthCheck: ResolverTypeWrapper<HealthCheck>;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  JSON: ResolverTypeWrapper<Scalars['JSON']['output']>;
  Mutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  Node: ResolverTypeWrapper<ResolversInterfaceTypes<ResolversTypes>['Node']>;
  PageInfo: ResolverTypeWrapper<PageInfo>;
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  Subscription: ResolverTypeWrapper<Record<PropertyKey, never>>;
  UUID: ResolverTypeWrapper<Scalars['UUID']['output']>;
}>;

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = ResolversObject<{
  AuditMeta: AuditMeta;
  BatchStats: BatchStats;
  Boolean: Scalars['Boolean']['output'];
  DateTime: Scalars['DateTime']['output'];
  Decimal: Scalars['Decimal']['output'];
  Domain01Connection: Domain01Connection;
  Domain01CreateInput: Domain01CreateInput;
  Domain01Edge: Domain01Edge;
  Domain01Entity: Domain01Entity;
  Domain01Event: Domain01Event;
  Domain01FilterInput: Domain01FilterInput;
  Domain01Result: ResolversUnionTypes<ResolversParentTypes>['Domain01Result'];
  Domain02Connection: Domain02Connection;
  Domain02CreateInput: Domain02CreateInput;
  Domain02Edge: Domain02Edge;
  Domain02Entity: Domain02Entity;
  Domain02Event: Domain02Event;
  Domain02FilterInput: Domain02FilterInput;
  Domain02Result: ResolversUnionTypes<ResolversParentTypes>['Domain02Result'];
  Domain03Connection: Domain03Connection;
  Domain03CreateInput: Domain03CreateInput;
  Domain03Edge: Domain03Edge;
  Domain03Entity: Domain03Entity;
  Domain03Event: Domain03Event;
  Domain03FilterInput: Domain03FilterInput;
  Domain03Result: ResolversUnionTypes<ResolversParentTypes>['Domain03Result'];
  Domain04Connection: Domain04Connection;
  Domain04CreateInput: Domain04CreateInput;
  Domain04Edge: Domain04Edge;
  Domain04Entity: Domain04Entity;
  Domain04Event: Domain04Event;
  Domain04FilterInput: Domain04FilterInput;
  Domain04Result: ResolversUnionTypes<ResolversParentTypes>['Domain04Result'];
  Domain05Connection: Domain05Connection;
  Domain05CreateInput: Domain05CreateInput;
  Domain05Edge: Domain05Edge;
  Domain05Entity: Domain05Entity;
  Domain05Event: Domain05Event;
  Domain05FilterInput: Domain05FilterInput;
  Domain05Result: ResolversUnionTypes<ResolversParentTypes>['Domain05Result'];
  Domain06Connection: Domain06Connection;
  Domain06CreateInput: Domain06CreateInput;
  Domain06Edge: Domain06Edge;
  Domain06Entity: Domain06Entity;
  Domain06Event: Domain06Event;
  Domain06FilterInput: Domain06FilterInput;
  Domain06Result: ResolversUnionTypes<ResolversParentTypes>['Domain06Result'];
  Domain07Connection: Domain07Connection;
  Domain07CreateInput: Domain07CreateInput;
  Domain07Edge: Domain07Edge;
  Domain07Entity: Domain07Entity;
  Domain07Event: Domain07Event;
  Domain07FilterInput: Domain07FilterInput;
  Domain07Result: ResolversUnionTypes<ResolversParentTypes>['Domain07Result'];
  Domain08Connection: Domain08Connection;
  Domain08CreateInput: Domain08CreateInput;
  Domain08Edge: Domain08Edge;
  Domain08Entity: Domain08Entity;
  Domain08Event: Domain08Event;
  Domain08FilterInput: Domain08FilterInput;
  Domain08Result: ResolversUnionTypes<ResolversParentTypes>['Domain08Result'];
  Domain09Connection: Domain09Connection;
  Domain09CreateInput: Domain09CreateInput;
  Domain09Edge: Domain09Edge;
  Domain09Entity: Domain09Entity;
  Domain09Event: Domain09Event;
  Domain09FilterInput: Domain09FilterInput;
  Domain09Result: ResolversUnionTypes<ResolversParentTypes>['Domain09Result'];
  Domain10Connection: Domain10Connection;
  Domain10CreateInput: Domain10CreateInput;
  Domain10Edge: Domain10Edge;
  Domain10Entity: Domain10Entity;
  Domain10Event: Domain10Event;
  Domain10FilterInput: Domain10FilterInput;
  Domain10Result: ResolversUnionTypes<ResolversParentTypes>['Domain10Result'];
  Domain11Connection: Domain11Connection;
  Domain11CreateInput: Domain11CreateInput;
  Domain11Edge: Domain11Edge;
  Domain11Entity: Domain11Entity;
  Domain11Event: Domain11Event;
  Domain11FilterInput: Domain11FilterInput;
  Domain11Result: ResolversUnionTypes<ResolversParentTypes>['Domain11Result'];
  Domain12Connection: Domain12Connection;
  Domain12CreateInput: Domain12CreateInput;
  Domain12Edge: Domain12Edge;
  Domain12Entity: Domain12Entity;
  Domain12Event: Domain12Event;
  Domain12FilterInput: Domain12FilterInput;
  Domain12Result: ResolversUnionTypes<ResolversParentTypes>['Domain12Result'];
  Domain13Connection: Domain13Connection;
  Domain13CreateInput: Domain13CreateInput;
  Domain13Edge: Domain13Edge;
  Domain13Entity: Domain13Entity;
  Domain13Event: Domain13Event;
  Domain13FilterInput: Domain13FilterInput;
  Domain13Result: ResolversUnionTypes<ResolversParentTypes>['Domain13Result'];
  Domain14Connection: Domain14Connection;
  Domain14CreateInput: Domain14CreateInput;
  Domain14Edge: Domain14Edge;
  Domain14Entity: Domain14Entity;
  Domain14Event: Domain14Event;
  Domain14FilterInput: Domain14FilterInput;
  Domain14Result: ResolversUnionTypes<ResolversParentTypes>['Domain14Result'];
  Domain15Connection: Domain15Connection;
  Domain15CreateInput: Domain15CreateInput;
  Domain15Edge: Domain15Edge;
  Domain15Entity: Domain15Entity;
  Domain15Event: Domain15Event;
  Domain15FilterInput: Domain15FilterInput;
  Domain15Result: ResolversUnionTypes<ResolversParentTypes>['Domain15Result'];
  Domain16Connection: Domain16Connection;
  Domain16CreateInput: Domain16CreateInput;
  Domain16Edge: Domain16Edge;
  Domain16Entity: Domain16Entity;
  Domain16Event: Domain16Event;
  Domain16FilterInput: Domain16FilterInput;
  Domain16Result: ResolversUnionTypes<ResolversParentTypes>['Domain16Result'];
  Domain17Connection: Domain17Connection;
  Domain17CreateInput: Domain17CreateInput;
  Domain17Edge: Domain17Edge;
  Domain17Entity: Domain17Entity;
  Domain17Event: Domain17Event;
  Domain17FilterInput: Domain17FilterInput;
  Domain17Result: ResolversUnionTypes<ResolversParentTypes>['Domain17Result'];
  Domain18Connection: Domain18Connection;
  Domain18CreateInput: Domain18CreateInput;
  Domain18Edge: Domain18Edge;
  Domain18Entity: Domain18Entity;
  Domain18Event: Domain18Event;
  Domain18FilterInput: Domain18FilterInput;
  Domain18Result: ResolversUnionTypes<ResolversParentTypes>['Domain18Result'];
  Domain19Connection: Domain19Connection;
  Domain19CreateInput: Domain19CreateInput;
  Domain19Edge: Domain19Edge;
  Domain19Entity: Domain19Entity;
  Domain19Event: Domain19Event;
  Domain19FilterInput: Domain19FilterInput;
  Domain19Result: ResolversUnionTypes<ResolversParentTypes>['Domain19Result'];
  Domain20Connection: Domain20Connection;
  Domain20CreateInput: Domain20CreateInput;
  Domain20Edge: Domain20Edge;
  Domain20Entity: Domain20Entity;
  Domain20Event: Domain20Event;
  Domain20FilterInput: Domain20FilterInput;
  Domain20Result: ResolversUnionTypes<ResolversParentTypes>['Domain20Result'];
  Domain21Connection: Domain21Connection;
  Domain21CreateInput: Domain21CreateInput;
  Domain21Edge: Domain21Edge;
  Domain21Entity: Domain21Entity;
  Domain21Event: Domain21Event;
  Domain21FilterInput: Domain21FilterInput;
  Domain21Result: ResolversUnionTypes<ResolversParentTypes>['Domain21Result'];
  Domain22Connection: Domain22Connection;
  Domain22CreateInput: Domain22CreateInput;
  Domain22Edge: Domain22Edge;
  Domain22Entity: Domain22Entity;
  Domain22Event: Domain22Event;
  Domain22FilterInput: Domain22FilterInput;
  Domain22Result: ResolversUnionTypes<ResolversParentTypes>['Domain22Result'];
  Domain23Connection: Domain23Connection;
  Domain23CreateInput: Domain23CreateInput;
  Domain23Edge: Domain23Edge;
  Domain23Entity: Domain23Entity;
  Domain23Event: Domain23Event;
  Domain23FilterInput: Domain23FilterInput;
  Domain23Result: ResolversUnionTypes<ResolversParentTypes>['Domain23Result'];
  Domain24Connection: Domain24Connection;
  Domain24CreateInput: Domain24CreateInput;
  Domain24Edge: Domain24Edge;
  Domain24Entity: Domain24Entity;
  Domain24Event: Domain24Event;
  Domain24FilterInput: Domain24FilterInput;
  Domain24Result: ResolversUnionTypes<ResolversParentTypes>['Domain24Result'];
  Domain25Connection: Domain25Connection;
  Domain25CreateInput: Domain25CreateInput;
  Domain25Edge: Domain25Edge;
  Domain25Entity: Domain25Entity;
  Domain25Event: Domain25Event;
  Domain25FilterInput: Domain25FilterInput;
  Domain25Result: ResolversUnionTypes<ResolversParentTypes>['Domain25Result'];
  Domain26Connection: Domain26Connection;
  Domain26CreateInput: Domain26CreateInput;
  Domain26Edge: Domain26Edge;
  Domain26Entity: Domain26Entity;
  Domain26Event: Domain26Event;
  Domain26FilterInput: Domain26FilterInput;
  Domain26Result: ResolversUnionTypes<ResolversParentTypes>['Domain26Result'];
  Domain27Connection: Domain27Connection;
  Domain27CreateInput: Domain27CreateInput;
  Domain27Edge: Domain27Edge;
  Domain27Entity: Domain27Entity;
  Domain27Event: Domain27Event;
  Domain27FilterInput: Domain27FilterInput;
  Domain27Result: ResolversUnionTypes<ResolversParentTypes>['Domain27Result'];
  Domain28Connection: Domain28Connection;
  Domain28CreateInput: Domain28CreateInput;
  Domain28Edge: Domain28Edge;
  Domain28Entity: Domain28Entity;
  Domain28Event: Domain28Event;
  Domain28FilterInput: Domain28FilterInput;
  Domain28Result: ResolversUnionTypes<ResolversParentTypes>['Domain28Result'];
  Domain29Connection: Domain29Connection;
  Domain29CreateInput: Domain29CreateInput;
  Domain29Edge: Domain29Edge;
  Domain29Entity: Domain29Entity;
  Domain29Event: Domain29Event;
  Domain29FilterInput: Domain29FilterInput;
  Domain29Result: ResolversUnionTypes<ResolversParentTypes>['Domain29Result'];
  Domain30Connection: Domain30Connection;
  Domain30CreateInput: Domain30CreateInput;
  Domain30Edge: Domain30Edge;
  Domain30Entity: Domain30Entity;
  Domain30Event: Domain30Event;
  Domain30FilterInput: Domain30FilterInput;
  Domain30Result: ResolversUnionTypes<ResolversParentTypes>['Domain30Result'];
  Domain31Connection: Domain31Connection;
  Domain31CreateInput: Domain31CreateInput;
  Domain31Edge: Domain31Edge;
  Domain31Entity: Domain31Entity;
  Domain31Event: Domain31Event;
  Domain31FilterInput: Domain31FilterInput;
  Domain31Result: ResolversUnionTypes<ResolversParentTypes>['Domain31Result'];
  Domain32Connection: Domain32Connection;
  Domain32CreateInput: Domain32CreateInput;
  Domain32Edge: Domain32Edge;
  Domain32Entity: Domain32Entity;
  Domain32Event: Domain32Event;
  Domain32FilterInput: Domain32FilterInput;
  Domain32Result: ResolversUnionTypes<ResolversParentTypes>['Domain32Result'];
  Domain33Connection: Domain33Connection;
  Domain33CreateInput: Domain33CreateInput;
  Domain33Edge: Domain33Edge;
  Domain33Entity: Domain33Entity;
  Domain33Event: Domain33Event;
  Domain33FilterInput: Domain33FilterInput;
  Domain33Result: ResolversUnionTypes<ResolversParentTypes>['Domain33Result'];
  Domain34Connection: Domain34Connection;
  Domain34CreateInput: Domain34CreateInput;
  Domain34Edge: Domain34Edge;
  Domain34Entity: Domain34Entity;
  Domain34Event: Domain34Event;
  Domain34FilterInput: Domain34FilterInput;
  Domain34Result: ResolversUnionTypes<ResolversParentTypes>['Domain34Result'];
  Domain35Connection: Domain35Connection;
  Domain35CreateInput: Domain35CreateInput;
  Domain35Edge: Domain35Edge;
  Domain35Entity: Domain35Entity;
  Domain35Event: Domain35Event;
  Domain35FilterInput: Domain35FilterInput;
  Domain35Result: ResolversUnionTypes<ResolversParentTypes>['Domain35Result'];
  Domain36Connection: Domain36Connection;
  Domain36CreateInput: Domain36CreateInput;
  Domain36Edge: Domain36Edge;
  Domain36Entity: Domain36Entity;
  Domain36Event: Domain36Event;
  Domain36FilterInput: Domain36FilterInput;
  Domain36Result: ResolversUnionTypes<ResolversParentTypes>['Domain36Result'];
  Domain37Connection: Domain37Connection;
  Domain37CreateInput: Domain37CreateInput;
  Domain37Edge: Domain37Edge;
  Domain37Entity: Domain37Entity;
  Domain37Event: Domain37Event;
  Domain37FilterInput: Domain37FilterInput;
  Domain37Result: ResolversUnionTypes<ResolversParentTypes>['Domain37Result'];
  Domain38Connection: Domain38Connection;
  Domain38CreateInput: Domain38CreateInput;
  Domain38Edge: Domain38Edge;
  Domain38Entity: Domain38Entity;
  Domain38Event: Domain38Event;
  Domain38FilterInput: Domain38FilterInput;
  Domain38Result: ResolversUnionTypes<ResolversParentTypes>['Domain38Result'];
  Domain39Connection: Domain39Connection;
  Domain39CreateInput: Domain39CreateInput;
  Domain39Edge: Domain39Edge;
  Domain39Entity: Domain39Entity;
  Domain39Event: Domain39Event;
  Domain39FilterInput: Domain39FilterInput;
  Domain39Result: ResolversUnionTypes<ResolversParentTypes>['Domain39Result'];
  Domain40Connection: Domain40Connection;
  Domain40CreateInput: Domain40CreateInput;
  Domain40Edge: Domain40Edge;
  Domain40Entity: Domain40Entity;
  Domain40Event: Domain40Event;
  Domain40FilterInput: Domain40FilterInput;
  Domain40Result: ResolversUnionTypes<ResolversParentTypes>['Domain40Result'];
  Domain41Connection: Domain41Connection;
  Domain41CreateInput: Domain41CreateInput;
  Domain41Edge: Domain41Edge;
  Domain41Entity: Domain41Entity;
  Domain41Event: Domain41Event;
  Domain41FilterInput: Domain41FilterInput;
  Domain41Result: ResolversUnionTypes<ResolversParentTypes>['Domain41Result'];
  Domain42Connection: Domain42Connection;
  Domain42CreateInput: Domain42CreateInput;
  Domain42Edge: Domain42Edge;
  Domain42Entity: Domain42Entity;
  Domain42Event: Domain42Event;
  Domain42FilterInput: Domain42FilterInput;
  Domain42Result: ResolversUnionTypes<ResolversParentTypes>['Domain42Result'];
  Domain43Connection: Domain43Connection;
  Domain43CreateInput: Domain43CreateInput;
  Domain43Edge: Domain43Edge;
  Domain43Entity: Domain43Entity;
  Domain43Event: Domain43Event;
  Domain43FilterInput: Domain43FilterInput;
  Domain43Result: ResolversUnionTypes<ResolversParentTypes>['Domain43Result'];
  Domain44Connection: Domain44Connection;
  Domain44CreateInput: Domain44CreateInput;
  Domain44Edge: Domain44Edge;
  Domain44Entity: Domain44Entity;
  Domain44Event: Domain44Event;
  Domain44FilterInput: Domain44FilterInput;
  Domain44Result: ResolversUnionTypes<ResolversParentTypes>['Domain44Result'];
  Domain45Connection: Domain45Connection;
  Domain45CreateInput: Domain45CreateInput;
  Domain45Edge: Domain45Edge;
  Domain45Entity: Domain45Entity;
  Domain45Event: Domain45Event;
  Domain45FilterInput: Domain45FilterInput;
  Domain45Result: ResolversUnionTypes<ResolversParentTypes>['Domain45Result'];
  Domain46Connection: Domain46Connection;
  Domain46CreateInput: Domain46CreateInput;
  Domain46Edge: Domain46Edge;
  Domain46Entity: Domain46Entity;
  Domain46Event: Domain46Event;
  Domain46FilterInput: Domain46FilterInput;
  Domain46Result: ResolversUnionTypes<ResolversParentTypes>['Domain46Result'];
  Domain47Connection: Domain47Connection;
  Domain47CreateInput: Domain47CreateInput;
  Domain47Edge: Domain47Edge;
  Domain47Entity: Domain47Entity;
  Domain47Event: Domain47Event;
  Domain47FilterInput: Domain47FilterInput;
  Domain47Result: ResolversUnionTypes<ResolversParentTypes>['Domain47Result'];
  Domain48Connection: Domain48Connection;
  Domain48CreateInput: Domain48CreateInput;
  Domain48Edge: Domain48Edge;
  Domain48Entity: Domain48Entity;
  Domain48Event: Domain48Event;
  Domain48FilterInput: Domain48FilterInput;
  Domain48Result: ResolversUnionTypes<ResolversParentTypes>['Domain48Result'];
  Domain49Connection: Domain49Connection;
  Domain49CreateInput: Domain49CreateInput;
  Domain49Edge: Domain49Edge;
  Domain49Entity: Domain49Entity;
  Domain49Event: Domain49Event;
  Domain49FilterInput: Domain49FilterInput;
  Domain49Result: ResolversUnionTypes<ResolversParentTypes>['Domain49Result'];
  Domain50Connection: Domain50Connection;
  Domain50CreateInput: Domain50CreateInput;
  Domain50Edge: Domain50Edge;
  Domain50Entity: Domain50Entity;
  Domain50Event: Domain50Event;
  Domain50FilterInput: Domain50FilterInput;
  Domain50Result: ResolversUnionTypes<ResolversParentTypes>['Domain50Result'];
  Domain51Connection: Domain51Connection;
  Domain51CreateInput: Domain51CreateInput;
  Domain51Edge: Domain51Edge;
  Domain51Entity: Domain51Entity;
  Domain51Event: Domain51Event;
  Domain51FilterInput: Domain51FilterInput;
  Domain51Result: ResolversUnionTypes<ResolversParentTypes>['Domain51Result'];
  Domain52Connection: Domain52Connection;
  Domain52CreateInput: Domain52CreateInput;
  Domain52Edge: Domain52Edge;
  Domain52Entity: Domain52Entity;
  Domain52Event: Domain52Event;
  Domain52FilterInput: Domain52FilterInput;
  Domain52Result: ResolversUnionTypes<ResolversParentTypes>['Domain52Result'];
  Domain53Connection: Domain53Connection;
  Domain53CreateInput: Domain53CreateInput;
  Domain53Edge: Domain53Edge;
  Domain53Entity: Domain53Entity;
  Domain53Event: Domain53Event;
  Domain53FilterInput: Domain53FilterInput;
  Domain53Result: ResolversUnionTypes<ResolversParentTypes>['Domain53Result'];
  Domain54Connection: Domain54Connection;
  Domain54CreateInput: Domain54CreateInput;
  Domain54Edge: Domain54Edge;
  Domain54Entity: Domain54Entity;
  Domain54Event: Domain54Event;
  Domain54FilterInput: Domain54FilterInput;
  Domain54Result: ResolversUnionTypes<ResolversParentTypes>['Domain54Result'];
  Domain55Connection: Domain55Connection;
  Domain55CreateInput: Domain55CreateInput;
  Domain55Edge: Domain55Edge;
  Domain55Entity: Domain55Entity;
  Domain55Event: Domain55Event;
  Domain55FilterInput: Domain55FilterInput;
  Domain55Result: ResolversUnionTypes<ResolversParentTypes>['Domain55Result'];
  Domain56Connection: Domain56Connection;
  Domain56CreateInput: Domain56CreateInput;
  Domain56Edge: Domain56Edge;
  Domain56Entity: Domain56Entity;
  Domain56Event: Domain56Event;
  Domain56FilterInput: Domain56FilterInput;
  Domain56Result: ResolversUnionTypes<ResolversParentTypes>['Domain56Result'];
  Domain57Connection: Domain57Connection;
  Domain57CreateInput: Domain57CreateInput;
  Domain57Edge: Domain57Edge;
  Domain57Entity: Domain57Entity;
  Domain57Event: Domain57Event;
  Domain57FilterInput: Domain57FilterInput;
  Domain57Result: ResolversUnionTypes<ResolversParentTypes>['Domain57Result'];
  Domain58Connection: Domain58Connection;
  Domain58CreateInput: Domain58CreateInput;
  Domain58Edge: Domain58Edge;
  Domain58Entity: Domain58Entity;
  Domain58Event: Domain58Event;
  Domain58FilterInput: Domain58FilterInput;
  Domain58Result: ResolversUnionTypes<ResolversParentTypes>['Domain58Result'];
  Domain59Connection: Domain59Connection;
  Domain59CreateInput: Domain59CreateInput;
  Domain59Edge: Domain59Edge;
  Domain59Entity: Domain59Entity;
  Domain59Event: Domain59Event;
  Domain59FilterInput: Domain59FilterInput;
  Domain59Result: ResolversUnionTypes<ResolversParentTypes>['Domain59Result'];
  Domain60Connection: Domain60Connection;
  Domain60CreateInput: Domain60CreateInput;
  Domain60Edge: Domain60Edge;
  Domain60Entity: Domain60Entity;
  Domain60Event: Domain60Event;
  Domain60FilterInput: Domain60FilterInput;
  Domain60Result: ResolversUnionTypes<ResolversParentTypes>['Domain60Result'];
  Domain61Connection: Domain61Connection;
  Domain61CreateInput: Domain61CreateInput;
  Domain61Edge: Domain61Edge;
  Domain61Entity: Domain61Entity;
  Domain61Event: Domain61Event;
  Domain61FilterInput: Domain61FilterInput;
  Domain61Result: ResolversUnionTypes<ResolversParentTypes>['Domain61Result'];
  Float: Scalars['Float']['output'];
  HealthCheck: HealthCheck;
  ID: Scalars['ID']['output'];
  Int: Scalars['Int']['output'];
  JSON: Scalars['JSON']['output'];
  Mutation: Record<PropertyKey, never>;
  Node: ResolversInterfaceTypes<ResolversParentTypes>['Node'];
  PageInfo: PageInfo;
  Query: Record<PropertyKey, never>;
  String: Scalars['String']['output'];
  Subscription: Record<PropertyKey, never>;
  UUID: Scalars['UUID']['output'];
}>;

export type AuditMetaResolvers<ContextType = any, ParentType extends ResolversParentTypes['AuditMeta'] = ResolversParentTypes['AuditMeta']> = ResolversObject<{
  actorId?: Resolver<Maybe<ResolversTypes['UUID']>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  updatedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
}>;

export type BatchStatsResolvers<ContextType = any, ParentType extends ResolversParentTypes['BatchStats'] = ResolversParentTypes['BatchStats']> = ResolversObject<{
  durationMs?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  failed?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  processed?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export interface DateTimeScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['DateTime'], any> {
  name: 'DateTime';
}

export interface DecimalScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['Decimal'], any> {
  name: 'Decimal';
}

export type Domain01ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain01Connection'] = ResolversParentTypes['Domain01Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain01Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain01EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain01Edge'] = ResolversParentTypes['Domain01Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain01Entity'], ParentType, ContextType>;
}>;

export type Domain01EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain01Entity'] = ResolversParentTypes['Domain01Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain01EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain01Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain01EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain01Event'] = ResolversParentTypes['Domain01Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain01Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain01ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain01Result'] = ResolversParentTypes['Domain01Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain01Entity' | 'Domain01Event', ParentType, ContextType>;
}>;

export type Domain02ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain02Connection'] = ResolversParentTypes['Domain02Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain02Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain02EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain02Edge'] = ResolversParentTypes['Domain02Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain02Entity'], ParentType, ContextType>;
}>;

export type Domain02EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain02Entity'] = ResolversParentTypes['Domain02Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain02EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain02Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain02EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain02Event'] = ResolversParentTypes['Domain02Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain02Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain02ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain02Result'] = ResolversParentTypes['Domain02Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain02Entity' | 'Domain02Event', ParentType, ContextType>;
}>;

export type Domain03ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain03Connection'] = ResolversParentTypes['Domain03Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain03Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain03EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain03Edge'] = ResolversParentTypes['Domain03Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain03Entity'], ParentType, ContextType>;
}>;

export type Domain03EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain03Entity'] = ResolversParentTypes['Domain03Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain03EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain03Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain03EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain03Event'] = ResolversParentTypes['Domain03Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain03Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain03ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain03Result'] = ResolversParentTypes['Domain03Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain03Entity' | 'Domain03Event', ParentType, ContextType>;
}>;

export type Domain04ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain04Connection'] = ResolversParentTypes['Domain04Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain04Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain04EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain04Edge'] = ResolversParentTypes['Domain04Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain04Entity'], ParentType, ContextType>;
}>;

export type Domain04EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain04Entity'] = ResolversParentTypes['Domain04Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain04EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain04Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain04EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain04Event'] = ResolversParentTypes['Domain04Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain04Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain04ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain04Result'] = ResolversParentTypes['Domain04Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain04Entity' | 'Domain04Event', ParentType, ContextType>;
}>;

export type Domain05ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain05Connection'] = ResolversParentTypes['Domain05Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain05Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain05EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain05Edge'] = ResolversParentTypes['Domain05Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain05Entity'], ParentType, ContextType>;
}>;

export type Domain05EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain05Entity'] = ResolversParentTypes['Domain05Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain05EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain05Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain05EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain05Event'] = ResolversParentTypes['Domain05Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain05Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain05ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain05Result'] = ResolversParentTypes['Domain05Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain05Entity' | 'Domain05Event', ParentType, ContextType>;
}>;

export type Domain06ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain06Connection'] = ResolversParentTypes['Domain06Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain06Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain06EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain06Edge'] = ResolversParentTypes['Domain06Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain06Entity'], ParentType, ContextType>;
}>;

export type Domain06EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain06Entity'] = ResolversParentTypes['Domain06Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain06EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain06Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain06EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain06Event'] = ResolversParentTypes['Domain06Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain06Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain06ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain06Result'] = ResolversParentTypes['Domain06Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain06Entity' | 'Domain06Event', ParentType, ContextType>;
}>;

export type Domain07ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain07Connection'] = ResolversParentTypes['Domain07Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain07Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain07EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain07Edge'] = ResolversParentTypes['Domain07Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain07Entity'], ParentType, ContextType>;
}>;

export type Domain07EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain07Entity'] = ResolversParentTypes['Domain07Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain07EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain07Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain07EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain07Event'] = ResolversParentTypes['Domain07Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain07Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain07ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain07Result'] = ResolversParentTypes['Domain07Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain07Entity' | 'Domain07Event', ParentType, ContextType>;
}>;

export type Domain08ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain08Connection'] = ResolversParentTypes['Domain08Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain08Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain08EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain08Edge'] = ResolversParentTypes['Domain08Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain08Entity'], ParentType, ContextType>;
}>;

export type Domain08EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain08Entity'] = ResolversParentTypes['Domain08Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain08EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain08Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain08EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain08Event'] = ResolversParentTypes['Domain08Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain08Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain08ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain08Result'] = ResolversParentTypes['Domain08Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain08Entity' | 'Domain08Event', ParentType, ContextType>;
}>;

export type Domain09ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain09Connection'] = ResolversParentTypes['Domain09Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain09Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain09EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain09Edge'] = ResolversParentTypes['Domain09Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain09Entity'], ParentType, ContextType>;
}>;

export type Domain09EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain09Entity'] = ResolversParentTypes['Domain09Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain09EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain09Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain09EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain09Event'] = ResolversParentTypes['Domain09Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain09Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain09ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain09Result'] = ResolversParentTypes['Domain09Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain09Entity' | 'Domain09Event', ParentType, ContextType>;
}>;

export type Domain10ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain10Connection'] = ResolversParentTypes['Domain10Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain10Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain10EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain10Edge'] = ResolversParentTypes['Domain10Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain10Entity'], ParentType, ContextType>;
}>;

export type Domain10EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain10Entity'] = ResolversParentTypes['Domain10Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain10EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain10Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain10EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain10Event'] = ResolversParentTypes['Domain10Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain10Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain10ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain10Result'] = ResolversParentTypes['Domain10Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain10Entity' | 'Domain10Event', ParentType, ContextType>;
}>;

export type Domain11ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain11Connection'] = ResolversParentTypes['Domain11Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain11Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain11EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain11Edge'] = ResolversParentTypes['Domain11Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain11Entity'], ParentType, ContextType>;
}>;

export type Domain11EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain11Entity'] = ResolversParentTypes['Domain11Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain11EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain11Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain11EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain11Event'] = ResolversParentTypes['Domain11Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain11Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain11ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain11Result'] = ResolversParentTypes['Domain11Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain11Entity' | 'Domain11Event', ParentType, ContextType>;
}>;

export type Domain12ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain12Connection'] = ResolversParentTypes['Domain12Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain12Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain12EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain12Edge'] = ResolversParentTypes['Domain12Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain12Entity'], ParentType, ContextType>;
}>;

export type Domain12EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain12Entity'] = ResolversParentTypes['Domain12Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain12EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain12Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain12EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain12Event'] = ResolversParentTypes['Domain12Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain12Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain12ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain12Result'] = ResolversParentTypes['Domain12Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain12Entity' | 'Domain12Event', ParentType, ContextType>;
}>;

export type Domain13ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain13Connection'] = ResolversParentTypes['Domain13Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain13Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain13EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain13Edge'] = ResolversParentTypes['Domain13Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain13Entity'], ParentType, ContextType>;
}>;

export type Domain13EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain13Entity'] = ResolversParentTypes['Domain13Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain13EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain13Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain13EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain13Event'] = ResolversParentTypes['Domain13Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain13Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain13ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain13Result'] = ResolversParentTypes['Domain13Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain13Entity' | 'Domain13Event', ParentType, ContextType>;
}>;

export type Domain14ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain14Connection'] = ResolversParentTypes['Domain14Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain14Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain14EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain14Edge'] = ResolversParentTypes['Domain14Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain14Entity'], ParentType, ContextType>;
}>;

export type Domain14EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain14Entity'] = ResolversParentTypes['Domain14Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain14EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain14Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain14EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain14Event'] = ResolversParentTypes['Domain14Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain14Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain14ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain14Result'] = ResolversParentTypes['Domain14Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain14Entity' | 'Domain14Event', ParentType, ContextType>;
}>;

export type Domain15ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain15Connection'] = ResolversParentTypes['Domain15Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain15Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain15EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain15Edge'] = ResolversParentTypes['Domain15Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain15Entity'], ParentType, ContextType>;
}>;

export type Domain15EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain15Entity'] = ResolversParentTypes['Domain15Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain15EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain15Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain15EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain15Event'] = ResolversParentTypes['Domain15Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain15Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain15ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain15Result'] = ResolversParentTypes['Domain15Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain15Entity' | 'Domain15Event', ParentType, ContextType>;
}>;

export type Domain16ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain16Connection'] = ResolversParentTypes['Domain16Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain16Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain16EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain16Edge'] = ResolversParentTypes['Domain16Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain16Entity'], ParentType, ContextType>;
}>;

export type Domain16EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain16Entity'] = ResolversParentTypes['Domain16Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain16EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain16Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain16EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain16Event'] = ResolversParentTypes['Domain16Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain16Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain16ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain16Result'] = ResolversParentTypes['Domain16Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain16Entity' | 'Domain16Event', ParentType, ContextType>;
}>;

export type Domain17ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain17Connection'] = ResolversParentTypes['Domain17Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain17Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain17EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain17Edge'] = ResolversParentTypes['Domain17Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain17Entity'], ParentType, ContextType>;
}>;

export type Domain17EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain17Entity'] = ResolversParentTypes['Domain17Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain17EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain17Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain17EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain17Event'] = ResolversParentTypes['Domain17Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain17Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain17ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain17Result'] = ResolversParentTypes['Domain17Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain17Entity' | 'Domain17Event', ParentType, ContextType>;
}>;

export type Domain18ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain18Connection'] = ResolversParentTypes['Domain18Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain18Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain18EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain18Edge'] = ResolversParentTypes['Domain18Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain18Entity'], ParentType, ContextType>;
}>;

export type Domain18EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain18Entity'] = ResolversParentTypes['Domain18Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain18EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain18Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain18EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain18Event'] = ResolversParentTypes['Domain18Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain18Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain18ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain18Result'] = ResolversParentTypes['Domain18Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain18Entity' | 'Domain18Event', ParentType, ContextType>;
}>;

export type Domain19ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain19Connection'] = ResolversParentTypes['Domain19Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain19Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain19EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain19Edge'] = ResolversParentTypes['Domain19Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain19Entity'], ParentType, ContextType>;
}>;

export type Domain19EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain19Entity'] = ResolversParentTypes['Domain19Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain19EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain19Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain19EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain19Event'] = ResolversParentTypes['Domain19Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain19Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain19ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain19Result'] = ResolversParentTypes['Domain19Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain19Entity' | 'Domain19Event', ParentType, ContextType>;
}>;

export type Domain20ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain20Connection'] = ResolversParentTypes['Domain20Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain20Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain20EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain20Edge'] = ResolversParentTypes['Domain20Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain20Entity'], ParentType, ContextType>;
}>;

export type Domain20EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain20Entity'] = ResolversParentTypes['Domain20Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain20EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain20Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain20EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain20Event'] = ResolversParentTypes['Domain20Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain20Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain20ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain20Result'] = ResolversParentTypes['Domain20Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain20Entity' | 'Domain20Event', ParentType, ContextType>;
}>;

export type Domain21ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain21Connection'] = ResolversParentTypes['Domain21Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain21Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain21EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain21Edge'] = ResolversParentTypes['Domain21Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain21Entity'], ParentType, ContextType>;
}>;

export type Domain21EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain21Entity'] = ResolversParentTypes['Domain21Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain21EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain21Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain21EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain21Event'] = ResolversParentTypes['Domain21Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain21Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain21ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain21Result'] = ResolversParentTypes['Domain21Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain21Entity' | 'Domain21Event', ParentType, ContextType>;
}>;

export type Domain22ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain22Connection'] = ResolversParentTypes['Domain22Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain22Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain22EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain22Edge'] = ResolversParentTypes['Domain22Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain22Entity'], ParentType, ContextType>;
}>;

export type Domain22EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain22Entity'] = ResolversParentTypes['Domain22Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain22EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain22Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain22EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain22Event'] = ResolversParentTypes['Domain22Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain22Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain22ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain22Result'] = ResolversParentTypes['Domain22Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain22Entity' | 'Domain22Event', ParentType, ContextType>;
}>;

export type Domain23ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain23Connection'] = ResolversParentTypes['Domain23Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain23Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain23EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain23Edge'] = ResolversParentTypes['Domain23Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain23Entity'], ParentType, ContextType>;
}>;

export type Domain23EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain23Entity'] = ResolversParentTypes['Domain23Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain23EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain23Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain23EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain23Event'] = ResolversParentTypes['Domain23Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain23Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain23ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain23Result'] = ResolversParentTypes['Domain23Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain23Entity' | 'Domain23Event', ParentType, ContextType>;
}>;

export type Domain24ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain24Connection'] = ResolversParentTypes['Domain24Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain24Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain24EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain24Edge'] = ResolversParentTypes['Domain24Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain24Entity'], ParentType, ContextType>;
}>;

export type Domain24EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain24Entity'] = ResolversParentTypes['Domain24Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain24EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain24Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain24EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain24Event'] = ResolversParentTypes['Domain24Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain24Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain24ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain24Result'] = ResolversParentTypes['Domain24Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain24Entity' | 'Domain24Event', ParentType, ContextType>;
}>;

export type Domain25ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain25Connection'] = ResolversParentTypes['Domain25Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain25Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain25EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain25Edge'] = ResolversParentTypes['Domain25Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain25Entity'], ParentType, ContextType>;
}>;

export type Domain25EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain25Entity'] = ResolversParentTypes['Domain25Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain25EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain25Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain25EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain25Event'] = ResolversParentTypes['Domain25Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain25Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain25ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain25Result'] = ResolversParentTypes['Domain25Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain25Entity' | 'Domain25Event', ParentType, ContextType>;
}>;

export type Domain26ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain26Connection'] = ResolversParentTypes['Domain26Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain26Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain26EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain26Edge'] = ResolversParentTypes['Domain26Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain26Entity'], ParentType, ContextType>;
}>;

export type Domain26EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain26Entity'] = ResolversParentTypes['Domain26Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain26EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain26Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain26EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain26Event'] = ResolversParentTypes['Domain26Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain26Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain26ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain26Result'] = ResolversParentTypes['Domain26Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain26Entity' | 'Domain26Event', ParentType, ContextType>;
}>;

export type Domain27ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain27Connection'] = ResolversParentTypes['Domain27Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain27Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain27EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain27Edge'] = ResolversParentTypes['Domain27Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain27Entity'], ParentType, ContextType>;
}>;

export type Domain27EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain27Entity'] = ResolversParentTypes['Domain27Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain27EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain27Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain27EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain27Event'] = ResolversParentTypes['Domain27Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain27Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain27ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain27Result'] = ResolversParentTypes['Domain27Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain27Entity' | 'Domain27Event', ParentType, ContextType>;
}>;

export type Domain28ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain28Connection'] = ResolversParentTypes['Domain28Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain28Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain28EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain28Edge'] = ResolversParentTypes['Domain28Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain28Entity'], ParentType, ContextType>;
}>;

export type Domain28EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain28Entity'] = ResolversParentTypes['Domain28Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain28EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain28Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain28EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain28Event'] = ResolversParentTypes['Domain28Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain28Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain28ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain28Result'] = ResolversParentTypes['Domain28Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain28Entity' | 'Domain28Event', ParentType, ContextType>;
}>;

export type Domain29ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain29Connection'] = ResolversParentTypes['Domain29Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain29Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain29EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain29Edge'] = ResolversParentTypes['Domain29Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain29Entity'], ParentType, ContextType>;
}>;

export type Domain29EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain29Entity'] = ResolversParentTypes['Domain29Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain29EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain29Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain29EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain29Event'] = ResolversParentTypes['Domain29Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain29Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain29ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain29Result'] = ResolversParentTypes['Domain29Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain29Entity' | 'Domain29Event', ParentType, ContextType>;
}>;

export type Domain30ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain30Connection'] = ResolversParentTypes['Domain30Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain30Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain30EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain30Edge'] = ResolversParentTypes['Domain30Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain30Entity'], ParentType, ContextType>;
}>;

export type Domain30EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain30Entity'] = ResolversParentTypes['Domain30Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain30EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain30Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain30EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain30Event'] = ResolversParentTypes['Domain30Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain30Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain30ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain30Result'] = ResolversParentTypes['Domain30Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain30Entity' | 'Domain30Event', ParentType, ContextType>;
}>;

export type Domain31ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain31Connection'] = ResolversParentTypes['Domain31Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain31Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain31EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain31Edge'] = ResolversParentTypes['Domain31Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain31Entity'], ParentType, ContextType>;
}>;

export type Domain31EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain31Entity'] = ResolversParentTypes['Domain31Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain31EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain31Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain31EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain31Event'] = ResolversParentTypes['Domain31Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain31Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain31ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain31Result'] = ResolversParentTypes['Domain31Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain31Entity' | 'Domain31Event', ParentType, ContextType>;
}>;

export type Domain32ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain32Connection'] = ResolversParentTypes['Domain32Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain32Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain32EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain32Edge'] = ResolversParentTypes['Domain32Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain32Entity'], ParentType, ContextType>;
}>;

export type Domain32EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain32Entity'] = ResolversParentTypes['Domain32Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain32EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain32Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain32EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain32Event'] = ResolversParentTypes['Domain32Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain32Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain32ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain32Result'] = ResolversParentTypes['Domain32Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain32Entity' | 'Domain32Event', ParentType, ContextType>;
}>;

export type Domain33ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain33Connection'] = ResolversParentTypes['Domain33Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain33Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain33EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain33Edge'] = ResolversParentTypes['Domain33Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain33Entity'], ParentType, ContextType>;
}>;

export type Domain33EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain33Entity'] = ResolversParentTypes['Domain33Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain33EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain33Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain33EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain33Event'] = ResolversParentTypes['Domain33Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain33Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain33ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain33Result'] = ResolversParentTypes['Domain33Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain33Entity' | 'Domain33Event', ParentType, ContextType>;
}>;

export type Domain34ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain34Connection'] = ResolversParentTypes['Domain34Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain34Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain34EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain34Edge'] = ResolversParentTypes['Domain34Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain34Entity'], ParentType, ContextType>;
}>;

export type Domain34EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain34Entity'] = ResolversParentTypes['Domain34Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain34EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain34Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain34EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain34Event'] = ResolversParentTypes['Domain34Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain34Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain34ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain34Result'] = ResolversParentTypes['Domain34Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain34Entity' | 'Domain34Event', ParentType, ContextType>;
}>;

export type Domain35ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain35Connection'] = ResolversParentTypes['Domain35Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain35Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain35EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain35Edge'] = ResolversParentTypes['Domain35Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain35Entity'], ParentType, ContextType>;
}>;

export type Domain35EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain35Entity'] = ResolversParentTypes['Domain35Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain35EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain35Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain35EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain35Event'] = ResolversParentTypes['Domain35Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain35Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain35ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain35Result'] = ResolversParentTypes['Domain35Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain35Entity' | 'Domain35Event', ParentType, ContextType>;
}>;

export type Domain36ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain36Connection'] = ResolversParentTypes['Domain36Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain36Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain36EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain36Edge'] = ResolversParentTypes['Domain36Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain36Entity'], ParentType, ContextType>;
}>;

export type Domain36EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain36Entity'] = ResolversParentTypes['Domain36Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain36EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain36Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain36EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain36Event'] = ResolversParentTypes['Domain36Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain36Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain36ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain36Result'] = ResolversParentTypes['Domain36Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain36Entity' | 'Domain36Event', ParentType, ContextType>;
}>;

export type Domain37ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain37Connection'] = ResolversParentTypes['Domain37Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain37Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain37EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain37Edge'] = ResolversParentTypes['Domain37Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain37Entity'], ParentType, ContextType>;
}>;

export type Domain37EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain37Entity'] = ResolversParentTypes['Domain37Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain37EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain37Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain37EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain37Event'] = ResolversParentTypes['Domain37Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain37Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain37ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain37Result'] = ResolversParentTypes['Domain37Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain37Entity' | 'Domain37Event', ParentType, ContextType>;
}>;

export type Domain38ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain38Connection'] = ResolversParentTypes['Domain38Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain38Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain38EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain38Edge'] = ResolversParentTypes['Domain38Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain38Entity'], ParentType, ContextType>;
}>;

export type Domain38EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain38Entity'] = ResolversParentTypes['Domain38Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain38EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain38Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain38EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain38Event'] = ResolversParentTypes['Domain38Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain38Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain38ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain38Result'] = ResolversParentTypes['Domain38Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain38Entity' | 'Domain38Event', ParentType, ContextType>;
}>;

export type Domain39ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain39Connection'] = ResolversParentTypes['Domain39Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain39Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain39EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain39Edge'] = ResolversParentTypes['Domain39Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain39Entity'], ParentType, ContextType>;
}>;

export type Domain39EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain39Entity'] = ResolversParentTypes['Domain39Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain39EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain39Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain39EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain39Event'] = ResolversParentTypes['Domain39Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain39Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain39ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain39Result'] = ResolversParentTypes['Domain39Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain39Entity' | 'Domain39Event', ParentType, ContextType>;
}>;

export type Domain40ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain40Connection'] = ResolversParentTypes['Domain40Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain40Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain40EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain40Edge'] = ResolversParentTypes['Domain40Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain40Entity'], ParentType, ContextType>;
}>;

export type Domain40EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain40Entity'] = ResolversParentTypes['Domain40Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain40EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain40Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain40EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain40Event'] = ResolversParentTypes['Domain40Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain40Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain40ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain40Result'] = ResolversParentTypes['Domain40Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain40Entity' | 'Domain40Event', ParentType, ContextType>;
}>;

export type Domain41ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain41Connection'] = ResolversParentTypes['Domain41Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain41Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain41EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain41Edge'] = ResolversParentTypes['Domain41Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain41Entity'], ParentType, ContextType>;
}>;

export type Domain41EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain41Entity'] = ResolversParentTypes['Domain41Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain41EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain41Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain41EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain41Event'] = ResolversParentTypes['Domain41Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain41Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain41ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain41Result'] = ResolversParentTypes['Domain41Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain41Entity' | 'Domain41Event', ParentType, ContextType>;
}>;

export type Domain42ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain42Connection'] = ResolversParentTypes['Domain42Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain42Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain42EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain42Edge'] = ResolversParentTypes['Domain42Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain42Entity'], ParentType, ContextType>;
}>;

export type Domain42EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain42Entity'] = ResolversParentTypes['Domain42Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain42EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain42Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain42EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain42Event'] = ResolversParentTypes['Domain42Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain42Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain42ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain42Result'] = ResolversParentTypes['Domain42Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain42Entity' | 'Domain42Event', ParentType, ContextType>;
}>;

export type Domain43ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain43Connection'] = ResolversParentTypes['Domain43Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain43Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain43EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain43Edge'] = ResolversParentTypes['Domain43Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain43Entity'], ParentType, ContextType>;
}>;

export type Domain43EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain43Entity'] = ResolversParentTypes['Domain43Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain43EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain43Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain43EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain43Event'] = ResolversParentTypes['Domain43Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain43Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain43ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain43Result'] = ResolversParentTypes['Domain43Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain43Entity' | 'Domain43Event', ParentType, ContextType>;
}>;

export type Domain44ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain44Connection'] = ResolversParentTypes['Domain44Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain44Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain44EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain44Edge'] = ResolversParentTypes['Domain44Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain44Entity'], ParentType, ContextType>;
}>;

export type Domain44EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain44Entity'] = ResolversParentTypes['Domain44Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain44EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain44Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain44EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain44Event'] = ResolversParentTypes['Domain44Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain44Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain44ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain44Result'] = ResolversParentTypes['Domain44Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain44Entity' | 'Domain44Event', ParentType, ContextType>;
}>;

export type Domain45ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain45Connection'] = ResolversParentTypes['Domain45Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain45Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain45EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain45Edge'] = ResolversParentTypes['Domain45Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain45Entity'], ParentType, ContextType>;
}>;

export type Domain45EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain45Entity'] = ResolversParentTypes['Domain45Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain45EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain45Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain45EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain45Event'] = ResolversParentTypes['Domain45Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain45Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain45ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain45Result'] = ResolversParentTypes['Domain45Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain45Entity' | 'Domain45Event', ParentType, ContextType>;
}>;

export type Domain46ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain46Connection'] = ResolversParentTypes['Domain46Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain46Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain46EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain46Edge'] = ResolversParentTypes['Domain46Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain46Entity'], ParentType, ContextType>;
}>;

export type Domain46EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain46Entity'] = ResolversParentTypes['Domain46Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain46EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain46Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain46EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain46Event'] = ResolversParentTypes['Domain46Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain46Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain46ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain46Result'] = ResolversParentTypes['Domain46Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain46Entity' | 'Domain46Event', ParentType, ContextType>;
}>;

export type Domain47ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain47Connection'] = ResolversParentTypes['Domain47Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain47Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain47EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain47Edge'] = ResolversParentTypes['Domain47Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain47Entity'], ParentType, ContextType>;
}>;

export type Domain47EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain47Entity'] = ResolversParentTypes['Domain47Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain47EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain47Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain47EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain47Event'] = ResolversParentTypes['Domain47Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain47Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain47ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain47Result'] = ResolversParentTypes['Domain47Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain47Entity' | 'Domain47Event', ParentType, ContextType>;
}>;

export type Domain48ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain48Connection'] = ResolversParentTypes['Domain48Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain48Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain48EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain48Edge'] = ResolversParentTypes['Domain48Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain48Entity'], ParentType, ContextType>;
}>;

export type Domain48EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain48Entity'] = ResolversParentTypes['Domain48Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain48EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain48Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain48EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain48Event'] = ResolversParentTypes['Domain48Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain48Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain48ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain48Result'] = ResolversParentTypes['Domain48Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain48Entity' | 'Domain48Event', ParentType, ContextType>;
}>;

export type Domain49ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain49Connection'] = ResolversParentTypes['Domain49Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain49Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain49EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain49Edge'] = ResolversParentTypes['Domain49Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain49Entity'], ParentType, ContextType>;
}>;

export type Domain49EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain49Entity'] = ResolversParentTypes['Domain49Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain49EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain49Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain49EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain49Event'] = ResolversParentTypes['Domain49Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain49Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain49ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain49Result'] = ResolversParentTypes['Domain49Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain49Entity' | 'Domain49Event', ParentType, ContextType>;
}>;

export type Domain50ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain50Connection'] = ResolversParentTypes['Domain50Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain50Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain50EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain50Edge'] = ResolversParentTypes['Domain50Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain50Entity'], ParentType, ContextType>;
}>;

export type Domain50EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain50Entity'] = ResolversParentTypes['Domain50Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain50EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain50Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain50EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain50Event'] = ResolversParentTypes['Domain50Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain50Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain50ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain50Result'] = ResolversParentTypes['Domain50Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain50Entity' | 'Domain50Event', ParentType, ContextType>;
}>;

export type Domain51ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain51Connection'] = ResolversParentTypes['Domain51Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain51Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain51EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain51Edge'] = ResolversParentTypes['Domain51Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain51Entity'], ParentType, ContextType>;
}>;

export type Domain51EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain51Entity'] = ResolversParentTypes['Domain51Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain51EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain51Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain51EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain51Event'] = ResolversParentTypes['Domain51Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain51Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain51ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain51Result'] = ResolversParentTypes['Domain51Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain51Entity' | 'Domain51Event', ParentType, ContextType>;
}>;

export type Domain52ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain52Connection'] = ResolversParentTypes['Domain52Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain52Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain52EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain52Edge'] = ResolversParentTypes['Domain52Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain52Entity'], ParentType, ContextType>;
}>;

export type Domain52EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain52Entity'] = ResolversParentTypes['Domain52Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain52EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain52Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain52EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain52Event'] = ResolversParentTypes['Domain52Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain52Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain52ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain52Result'] = ResolversParentTypes['Domain52Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain52Entity' | 'Domain52Event', ParentType, ContextType>;
}>;

export type Domain53ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain53Connection'] = ResolversParentTypes['Domain53Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain53Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain53EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain53Edge'] = ResolversParentTypes['Domain53Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain53Entity'], ParentType, ContextType>;
}>;

export type Domain53EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain53Entity'] = ResolversParentTypes['Domain53Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain53EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain53Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain53EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain53Event'] = ResolversParentTypes['Domain53Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain53Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain53ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain53Result'] = ResolversParentTypes['Domain53Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain53Entity' | 'Domain53Event', ParentType, ContextType>;
}>;

export type Domain54ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain54Connection'] = ResolversParentTypes['Domain54Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain54Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain54EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain54Edge'] = ResolversParentTypes['Domain54Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain54Entity'], ParentType, ContextType>;
}>;

export type Domain54EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain54Entity'] = ResolversParentTypes['Domain54Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain54EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain54Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain54EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain54Event'] = ResolversParentTypes['Domain54Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain54Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain54ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain54Result'] = ResolversParentTypes['Domain54Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain54Entity' | 'Domain54Event', ParentType, ContextType>;
}>;

export type Domain55ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain55Connection'] = ResolversParentTypes['Domain55Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain55Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain55EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain55Edge'] = ResolversParentTypes['Domain55Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain55Entity'], ParentType, ContextType>;
}>;

export type Domain55EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain55Entity'] = ResolversParentTypes['Domain55Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain55EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain55Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain55EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain55Event'] = ResolversParentTypes['Domain55Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain55Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain55ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain55Result'] = ResolversParentTypes['Domain55Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain55Entity' | 'Domain55Event', ParentType, ContextType>;
}>;

export type Domain56ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain56Connection'] = ResolversParentTypes['Domain56Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain56Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain56EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain56Edge'] = ResolversParentTypes['Domain56Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain56Entity'], ParentType, ContextType>;
}>;

export type Domain56EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain56Entity'] = ResolversParentTypes['Domain56Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain56EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain56Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain56EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain56Event'] = ResolversParentTypes['Domain56Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain56Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain56ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain56Result'] = ResolversParentTypes['Domain56Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain56Entity' | 'Domain56Event', ParentType, ContextType>;
}>;

export type Domain57ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain57Connection'] = ResolversParentTypes['Domain57Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain57Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain57EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain57Edge'] = ResolversParentTypes['Domain57Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain57Entity'], ParentType, ContextType>;
}>;

export type Domain57EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain57Entity'] = ResolversParentTypes['Domain57Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain57EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain57Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain57EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain57Event'] = ResolversParentTypes['Domain57Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain57Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain57ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain57Result'] = ResolversParentTypes['Domain57Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain57Entity' | 'Domain57Event', ParentType, ContextType>;
}>;

export type Domain58ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain58Connection'] = ResolversParentTypes['Domain58Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain58Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain58EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain58Edge'] = ResolversParentTypes['Domain58Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain58Entity'], ParentType, ContextType>;
}>;

export type Domain58EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain58Entity'] = ResolversParentTypes['Domain58Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain58EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain58Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain58EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain58Event'] = ResolversParentTypes['Domain58Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain58Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain58ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain58Result'] = ResolversParentTypes['Domain58Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain58Entity' | 'Domain58Event', ParentType, ContextType>;
}>;

export type Domain59ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain59Connection'] = ResolversParentTypes['Domain59Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain59Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain59EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain59Edge'] = ResolversParentTypes['Domain59Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain59Entity'], ParentType, ContextType>;
}>;

export type Domain59EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain59Entity'] = ResolversParentTypes['Domain59Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain59EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain59Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain59EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain59Event'] = ResolversParentTypes['Domain59Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain59Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain59ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain59Result'] = ResolversParentTypes['Domain59Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain59Entity' | 'Domain59Event', ParentType, ContextType>;
}>;

export type Domain60ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain60Connection'] = ResolversParentTypes['Domain60Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain60Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain60EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain60Edge'] = ResolversParentTypes['Domain60Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain60Entity'], ParentType, ContextType>;
}>;

export type Domain60EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain60Entity'] = ResolversParentTypes['Domain60Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain60EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain60Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain60EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain60Event'] = ResolversParentTypes['Domain60Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain60Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain60ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain60Result'] = ResolversParentTypes['Domain60Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain60Entity' | 'Domain60Event', ParentType, ContextType>;
}>;

export type Domain61ConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain61Connection'] = ResolversParentTypes['Domain61Connection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['Domain61Edge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Domain61EdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain61Edge'] = ResolversParentTypes['Domain61Edge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Domain61Entity'], ParentType, ContextType>;
}>;

export type Domain61EntityResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain61Entity'] = ResolversParentTypes['Domain61Entity']> = ResolversObject<{
  amount?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  audit?: Resolver<ResolversTypes['AuditMeta'], ParentType, ContextType>;
  extra?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType, RequireFields<Domain61EntityExtraArgs, 'key'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['Domain61Status'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain61EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain61Event'] = ResolversParentTypes['Domain61Event']> = ResolversObject<{
  emittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  entity?: Resolver<ResolversTypes['Domain61Entity'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Domain61ResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['Domain61Result'] = ResolversParentTypes['Domain61Result']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain61Entity' | 'Domain61Event', ParentType, ContextType>;
}>;

export type HealthCheckResolvers<ContextType = any, ParentType extends ResolversParentTypes['HealthCheck'] = ResolversParentTypes['HealthCheck']> = ResolversObject<{
  meta?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType>;
  ok?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  version?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export interface JsonScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['JSON'], any> {
  name: 'JSON';
}

export type MutationResolvers<ContextType = any, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = ResolversObject<{
  createDomain01?: Resolver<ResolversTypes['Domain01Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain01Args, 'input'>>;
  createDomain02?: Resolver<ResolversTypes['Domain02Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain02Args, 'input'>>;
  createDomain03?: Resolver<ResolversTypes['Domain03Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain03Args, 'input'>>;
  createDomain04?: Resolver<ResolversTypes['Domain04Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain04Args, 'input'>>;
  createDomain05?: Resolver<ResolversTypes['Domain05Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain05Args, 'input'>>;
  createDomain06?: Resolver<ResolversTypes['Domain06Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain06Args, 'input'>>;
  createDomain07?: Resolver<ResolversTypes['Domain07Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain07Args, 'input'>>;
  createDomain08?: Resolver<ResolversTypes['Domain08Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain08Args, 'input'>>;
  createDomain09?: Resolver<ResolversTypes['Domain09Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain09Args, 'input'>>;
  createDomain10?: Resolver<ResolversTypes['Domain10Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain10Args, 'input'>>;
  createDomain11?: Resolver<ResolversTypes['Domain11Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain11Args, 'input'>>;
  createDomain12?: Resolver<ResolversTypes['Domain12Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain12Args, 'input'>>;
  createDomain13?: Resolver<ResolversTypes['Domain13Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain13Args, 'input'>>;
  createDomain14?: Resolver<ResolversTypes['Domain14Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain14Args, 'input'>>;
  createDomain15?: Resolver<ResolversTypes['Domain15Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain15Args, 'input'>>;
  createDomain16?: Resolver<ResolversTypes['Domain16Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain16Args, 'input'>>;
  createDomain17?: Resolver<ResolversTypes['Domain17Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain17Args, 'input'>>;
  createDomain18?: Resolver<ResolversTypes['Domain18Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain18Args, 'input'>>;
  createDomain19?: Resolver<ResolversTypes['Domain19Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain19Args, 'input'>>;
  createDomain20?: Resolver<ResolversTypes['Domain20Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain20Args, 'input'>>;
  createDomain21?: Resolver<ResolversTypes['Domain21Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain21Args, 'input'>>;
  createDomain22?: Resolver<ResolversTypes['Domain22Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain22Args, 'input'>>;
  createDomain23?: Resolver<ResolversTypes['Domain23Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain23Args, 'input'>>;
  createDomain24?: Resolver<ResolversTypes['Domain24Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain24Args, 'input'>>;
  createDomain25?: Resolver<ResolversTypes['Domain25Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain25Args, 'input'>>;
  createDomain26?: Resolver<ResolversTypes['Domain26Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain26Args, 'input'>>;
  createDomain27?: Resolver<ResolversTypes['Domain27Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain27Args, 'input'>>;
  createDomain28?: Resolver<ResolversTypes['Domain28Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain28Args, 'input'>>;
  createDomain29?: Resolver<ResolversTypes['Domain29Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain29Args, 'input'>>;
  createDomain30?: Resolver<ResolversTypes['Domain30Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain30Args, 'input'>>;
  createDomain31?: Resolver<ResolversTypes['Domain31Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain31Args, 'input'>>;
  createDomain32?: Resolver<ResolversTypes['Domain32Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain32Args, 'input'>>;
  createDomain33?: Resolver<ResolversTypes['Domain33Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain33Args, 'input'>>;
  createDomain34?: Resolver<ResolversTypes['Domain34Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain34Args, 'input'>>;
  createDomain35?: Resolver<ResolversTypes['Domain35Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain35Args, 'input'>>;
  createDomain36?: Resolver<ResolversTypes['Domain36Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain36Args, 'input'>>;
  createDomain37?: Resolver<ResolversTypes['Domain37Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain37Args, 'input'>>;
  createDomain38?: Resolver<ResolversTypes['Domain38Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain38Args, 'input'>>;
  createDomain39?: Resolver<ResolversTypes['Domain39Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain39Args, 'input'>>;
  createDomain40?: Resolver<ResolversTypes['Domain40Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain40Args, 'input'>>;
  createDomain41?: Resolver<ResolversTypes['Domain41Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain41Args, 'input'>>;
  createDomain42?: Resolver<ResolversTypes['Domain42Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain42Args, 'input'>>;
  createDomain43?: Resolver<ResolversTypes['Domain43Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain43Args, 'input'>>;
  createDomain44?: Resolver<ResolversTypes['Domain44Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain44Args, 'input'>>;
  createDomain45?: Resolver<ResolversTypes['Domain45Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain45Args, 'input'>>;
  createDomain46?: Resolver<ResolversTypes['Domain46Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain46Args, 'input'>>;
  createDomain47?: Resolver<ResolversTypes['Domain47Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain47Args, 'input'>>;
  createDomain48?: Resolver<ResolversTypes['Domain48Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain48Args, 'input'>>;
  createDomain49?: Resolver<ResolversTypes['Domain49Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain49Args, 'input'>>;
  createDomain50?: Resolver<ResolversTypes['Domain50Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain50Args, 'input'>>;
  createDomain51?: Resolver<ResolversTypes['Domain51Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain51Args, 'input'>>;
  createDomain52?: Resolver<ResolversTypes['Domain52Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain52Args, 'input'>>;
  createDomain53?: Resolver<ResolversTypes['Domain53Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain53Args, 'input'>>;
  createDomain54?: Resolver<ResolversTypes['Domain54Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain54Args, 'input'>>;
  createDomain55?: Resolver<ResolversTypes['Domain55Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain55Args, 'input'>>;
  createDomain56?: Resolver<ResolversTypes['Domain56Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain56Args, 'input'>>;
  createDomain57?: Resolver<ResolversTypes['Domain57Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain57Args, 'input'>>;
  createDomain58?: Resolver<ResolversTypes['Domain58Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain58Args, 'input'>>;
  createDomain59?: Resolver<ResolversTypes['Domain59Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain59Args, 'input'>>;
  createDomain60?: Resolver<ResolversTypes['Domain60Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain60Args, 'input'>>;
  createDomain61?: Resolver<ResolversTypes['Domain61Entity'], ParentType, ContextType, RequireFields<MutationCreateDomain61Args, 'input'>>;
  ping?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
}>;

export type NodeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Node'] = ResolversParentTypes['Node']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Domain01Entity' | 'Domain02Entity' | 'Domain03Entity' | 'Domain04Entity' | 'Domain05Entity' | 'Domain06Entity' | 'Domain07Entity' | 'Domain08Entity' | 'Domain09Entity' | 'Domain10Entity' | 'Domain11Entity' | 'Domain12Entity' | 'Domain13Entity' | 'Domain14Entity' | 'Domain15Entity' | 'Domain16Entity' | 'Domain17Entity' | 'Domain18Entity' | 'Domain19Entity' | 'Domain20Entity' | 'Domain21Entity' | 'Domain22Entity' | 'Domain23Entity' | 'Domain24Entity' | 'Domain25Entity' | 'Domain26Entity' | 'Domain27Entity' | 'Domain28Entity' | 'Domain29Entity' | 'Domain30Entity' | 'Domain31Entity' | 'Domain32Entity' | 'Domain33Entity' | 'Domain34Entity' | 'Domain35Entity' | 'Domain36Entity' | 'Domain37Entity' | 'Domain38Entity' | 'Domain39Entity' | 'Domain40Entity' | 'Domain41Entity' | 'Domain42Entity' | 'Domain43Entity' | 'Domain44Entity' | 'Domain45Entity' | 'Domain46Entity' | 'Domain47Entity' | 'Domain48Entity' | 'Domain49Entity' | 'Domain50Entity' | 'Domain51Entity' | 'Domain52Entity' | 'Domain53Entity' | 'Domain54Entity' | 'Domain55Entity' | 'Domain56Entity' | 'Domain57Entity' | 'Domain58Entity' | 'Domain59Entity' | 'Domain60Entity' | 'Domain61Entity', ParentType, ContextType>;
}>;

export type PageInfoResolvers<ContextType = any, ParentType extends ResolversParentTypes['PageInfo'] = ResolversParentTypes['PageInfo']> = ResolversObject<{
  endCursor?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  hasNextPage?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
}>;

export type QueryResolvers<ContextType = any, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = ResolversObject<{
  domain01?: Resolver<Maybe<ResolversTypes['Domain01Entity']>, ParentType, ContextType, RequireFields<QueryDomain01Args, 'id'>>;
  domain01List?: Resolver<ResolversTypes['Domain01Connection'], ParentType, ContextType, Partial<QueryDomain01ListArgs>>;
  domain01Lookup?: Resolver<Maybe<ResolversTypes['Domain01Result']>, ParentType, ContextType, RequireFields<QueryDomain01LookupArgs, 'id'>>;
  domain02?: Resolver<Maybe<ResolversTypes['Domain02Entity']>, ParentType, ContextType, RequireFields<QueryDomain02Args, 'id'>>;
  domain02List?: Resolver<ResolversTypes['Domain02Connection'], ParentType, ContextType, Partial<QueryDomain02ListArgs>>;
  domain02Lookup?: Resolver<Maybe<ResolversTypes['Domain02Result']>, ParentType, ContextType, RequireFields<QueryDomain02LookupArgs, 'id'>>;
  domain03?: Resolver<Maybe<ResolversTypes['Domain03Entity']>, ParentType, ContextType, RequireFields<QueryDomain03Args, 'id'>>;
  domain03List?: Resolver<ResolversTypes['Domain03Connection'], ParentType, ContextType, Partial<QueryDomain03ListArgs>>;
  domain03Lookup?: Resolver<Maybe<ResolversTypes['Domain03Result']>, ParentType, ContextType, RequireFields<QueryDomain03LookupArgs, 'id'>>;
  domain04?: Resolver<Maybe<ResolversTypes['Domain04Entity']>, ParentType, ContextType, RequireFields<QueryDomain04Args, 'id'>>;
  domain04List?: Resolver<ResolversTypes['Domain04Connection'], ParentType, ContextType, Partial<QueryDomain04ListArgs>>;
  domain04Lookup?: Resolver<Maybe<ResolversTypes['Domain04Result']>, ParentType, ContextType, RequireFields<QueryDomain04LookupArgs, 'id'>>;
  domain05?: Resolver<Maybe<ResolversTypes['Domain05Entity']>, ParentType, ContextType, RequireFields<QueryDomain05Args, 'id'>>;
  domain05List?: Resolver<ResolversTypes['Domain05Connection'], ParentType, ContextType, Partial<QueryDomain05ListArgs>>;
  domain05Lookup?: Resolver<Maybe<ResolversTypes['Domain05Result']>, ParentType, ContextType, RequireFields<QueryDomain05LookupArgs, 'id'>>;
  domain06?: Resolver<Maybe<ResolversTypes['Domain06Entity']>, ParentType, ContextType, RequireFields<QueryDomain06Args, 'id'>>;
  domain06List?: Resolver<ResolversTypes['Domain06Connection'], ParentType, ContextType, Partial<QueryDomain06ListArgs>>;
  domain06Lookup?: Resolver<Maybe<ResolversTypes['Domain06Result']>, ParentType, ContextType, RequireFields<QueryDomain06LookupArgs, 'id'>>;
  domain07?: Resolver<Maybe<ResolversTypes['Domain07Entity']>, ParentType, ContextType, RequireFields<QueryDomain07Args, 'id'>>;
  domain07List?: Resolver<ResolversTypes['Domain07Connection'], ParentType, ContextType, Partial<QueryDomain07ListArgs>>;
  domain07Lookup?: Resolver<Maybe<ResolversTypes['Domain07Result']>, ParentType, ContextType, RequireFields<QueryDomain07LookupArgs, 'id'>>;
  domain08?: Resolver<Maybe<ResolversTypes['Domain08Entity']>, ParentType, ContextType, RequireFields<QueryDomain08Args, 'id'>>;
  domain08List?: Resolver<ResolversTypes['Domain08Connection'], ParentType, ContextType, Partial<QueryDomain08ListArgs>>;
  domain08Lookup?: Resolver<Maybe<ResolversTypes['Domain08Result']>, ParentType, ContextType, RequireFields<QueryDomain08LookupArgs, 'id'>>;
  domain09?: Resolver<Maybe<ResolversTypes['Domain09Entity']>, ParentType, ContextType, RequireFields<QueryDomain09Args, 'id'>>;
  domain09List?: Resolver<ResolversTypes['Domain09Connection'], ParentType, ContextType, Partial<QueryDomain09ListArgs>>;
  domain09Lookup?: Resolver<Maybe<ResolversTypes['Domain09Result']>, ParentType, ContextType, RequireFields<QueryDomain09LookupArgs, 'id'>>;
  domain10?: Resolver<Maybe<ResolversTypes['Domain10Entity']>, ParentType, ContextType, RequireFields<QueryDomain10Args, 'id'>>;
  domain10List?: Resolver<ResolversTypes['Domain10Connection'], ParentType, ContextType, Partial<QueryDomain10ListArgs>>;
  domain10Lookup?: Resolver<Maybe<ResolversTypes['Domain10Result']>, ParentType, ContextType, RequireFields<QueryDomain10LookupArgs, 'id'>>;
  domain11?: Resolver<Maybe<ResolversTypes['Domain11Entity']>, ParentType, ContextType, RequireFields<QueryDomain11Args, 'id'>>;
  domain11List?: Resolver<ResolversTypes['Domain11Connection'], ParentType, ContextType, Partial<QueryDomain11ListArgs>>;
  domain11Lookup?: Resolver<Maybe<ResolversTypes['Domain11Result']>, ParentType, ContextType, RequireFields<QueryDomain11LookupArgs, 'id'>>;
  domain12?: Resolver<Maybe<ResolversTypes['Domain12Entity']>, ParentType, ContextType, RequireFields<QueryDomain12Args, 'id'>>;
  domain12List?: Resolver<ResolversTypes['Domain12Connection'], ParentType, ContextType, Partial<QueryDomain12ListArgs>>;
  domain12Lookup?: Resolver<Maybe<ResolversTypes['Domain12Result']>, ParentType, ContextType, RequireFields<QueryDomain12LookupArgs, 'id'>>;
  domain13?: Resolver<Maybe<ResolversTypes['Domain13Entity']>, ParentType, ContextType, RequireFields<QueryDomain13Args, 'id'>>;
  domain13List?: Resolver<ResolversTypes['Domain13Connection'], ParentType, ContextType, Partial<QueryDomain13ListArgs>>;
  domain13Lookup?: Resolver<Maybe<ResolversTypes['Domain13Result']>, ParentType, ContextType, RequireFields<QueryDomain13LookupArgs, 'id'>>;
  domain14?: Resolver<Maybe<ResolversTypes['Domain14Entity']>, ParentType, ContextType, RequireFields<QueryDomain14Args, 'id'>>;
  domain14List?: Resolver<ResolversTypes['Domain14Connection'], ParentType, ContextType, Partial<QueryDomain14ListArgs>>;
  domain14Lookup?: Resolver<Maybe<ResolversTypes['Domain14Result']>, ParentType, ContextType, RequireFields<QueryDomain14LookupArgs, 'id'>>;
  domain15?: Resolver<Maybe<ResolversTypes['Domain15Entity']>, ParentType, ContextType, RequireFields<QueryDomain15Args, 'id'>>;
  domain15List?: Resolver<ResolversTypes['Domain15Connection'], ParentType, ContextType, Partial<QueryDomain15ListArgs>>;
  domain15Lookup?: Resolver<Maybe<ResolversTypes['Domain15Result']>, ParentType, ContextType, RequireFields<QueryDomain15LookupArgs, 'id'>>;
  domain16?: Resolver<Maybe<ResolversTypes['Domain16Entity']>, ParentType, ContextType, RequireFields<QueryDomain16Args, 'id'>>;
  domain16List?: Resolver<ResolversTypes['Domain16Connection'], ParentType, ContextType, Partial<QueryDomain16ListArgs>>;
  domain16Lookup?: Resolver<Maybe<ResolversTypes['Domain16Result']>, ParentType, ContextType, RequireFields<QueryDomain16LookupArgs, 'id'>>;
  domain17?: Resolver<Maybe<ResolversTypes['Domain17Entity']>, ParentType, ContextType, RequireFields<QueryDomain17Args, 'id'>>;
  domain17List?: Resolver<ResolversTypes['Domain17Connection'], ParentType, ContextType, Partial<QueryDomain17ListArgs>>;
  domain17Lookup?: Resolver<Maybe<ResolversTypes['Domain17Result']>, ParentType, ContextType, RequireFields<QueryDomain17LookupArgs, 'id'>>;
  domain18?: Resolver<Maybe<ResolversTypes['Domain18Entity']>, ParentType, ContextType, RequireFields<QueryDomain18Args, 'id'>>;
  domain18List?: Resolver<ResolversTypes['Domain18Connection'], ParentType, ContextType, Partial<QueryDomain18ListArgs>>;
  domain18Lookup?: Resolver<Maybe<ResolversTypes['Domain18Result']>, ParentType, ContextType, RequireFields<QueryDomain18LookupArgs, 'id'>>;
  domain19?: Resolver<Maybe<ResolversTypes['Domain19Entity']>, ParentType, ContextType, RequireFields<QueryDomain19Args, 'id'>>;
  domain19List?: Resolver<ResolversTypes['Domain19Connection'], ParentType, ContextType, Partial<QueryDomain19ListArgs>>;
  domain19Lookup?: Resolver<Maybe<ResolversTypes['Domain19Result']>, ParentType, ContextType, RequireFields<QueryDomain19LookupArgs, 'id'>>;
  domain20?: Resolver<Maybe<ResolversTypes['Domain20Entity']>, ParentType, ContextType, RequireFields<QueryDomain20Args, 'id'>>;
  domain20List?: Resolver<ResolversTypes['Domain20Connection'], ParentType, ContextType, Partial<QueryDomain20ListArgs>>;
  domain20Lookup?: Resolver<Maybe<ResolversTypes['Domain20Result']>, ParentType, ContextType, RequireFields<QueryDomain20LookupArgs, 'id'>>;
  domain21?: Resolver<Maybe<ResolversTypes['Domain21Entity']>, ParentType, ContextType, RequireFields<QueryDomain21Args, 'id'>>;
  domain21List?: Resolver<ResolversTypes['Domain21Connection'], ParentType, ContextType, Partial<QueryDomain21ListArgs>>;
  domain21Lookup?: Resolver<Maybe<ResolversTypes['Domain21Result']>, ParentType, ContextType, RequireFields<QueryDomain21LookupArgs, 'id'>>;
  domain22?: Resolver<Maybe<ResolversTypes['Domain22Entity']>, ParentType, ContextType, RequireFields<QueryDomain22Args, 'id'>>;
  domain22List?: Resolver<ResolversTypes['Domain22Connection'], ParentType, ContextType, Partial<QueryDomain22ListArgs>>;
  domain22Lookup?: Resolver<Maybe<ResolversTypes['Domain22Result']>, ParentType, ContextType, RequireFields<QueryDomain22LookupArgs, 'id'>>;
  domain23?: Resolver<Maybe<ResolversTypes['Domain23Entity']>, ParentType, ContextType, RequireFields<QueryDomain23Args, 'id'>>;
  domain23List?: Resolver<ResolversTypes['Domain23Connection'], ParentType, ContextType, Partial<QueryDomain23ListArgs>>;
  domain23Lookup?: Resolver<Maybe<ResolversTypes['Domain23Result']>, ParentType, ContextType, RequireFields<QueryDomain23LookupArgs, 'id'>>;
  domain24?: Resolver<Maybe<ResolversTypes['Domain24Entity']>, ParentType, ContextType, RequireFields<QueryDomain24Args, 'id'>>;
  domain24List?: Resolver<ResolversTypes['Domain24Connection'], ParentType, ContextType, Partial<QueryDomain24ListArgs>>;
  domain24Lookup?: Resolver<Maybe<ResolversTypes['Domain24Result']>, ParentType, ContextType, RequireFields<QueryDomain24LookupArgs, 'id'>>;
  domain25?: Resolver<Maybe<ResolversTypes['Domain25Entity']>, ParentType, ContextType, RequireFields<QueryDomain25Args, 'id'>>;
  domain25List?: Resolver<ResolversTypes['Domain25Connection'], ParentType, ContextType, Partial<QueryDomain25ListArgs>>;
  domain25Lookup?: Resolver<Maybe<ResolversTypes['Domain25Result']>, ParentType, ContextType, RequireFields<QueryDomain25LookupArgs, 'id'>>;
  domain26?: Resolver<Maybe<ResolversTypes['Domain26Entity']>, ParentType, ContextType, RequireFields<QueryDomain26Args, 'id'>>;
  domain26List?: Resolver<ResolversTypes['Domain26Connection'], ParentType, ContextType, Partial<QueryDomain26ListArgs>>;
  domain26Lookup?: Resolver<Maybe<ResolversTypes['Domain26Result']>, ParentType, ContextType, RequireFields<QueryDomain26LookupArgs, 'id'>>;
  domain27?: Resolver<Maybe<ResolversTypes['Domain27Entity']>, ParentType, ContextType, RequireFields<QueryDomain27Args, 'id'>>;
  domain27List?: Resolver<ResolversTypes['Domain27Connection'], ParentType, ContextType, Partial<QueryDomain27ListArgs>>;
  domain27Lookup?: Resolver<Maybe<ResolversTypes['Domain27Result']>, ParentType, ContextType, RequireFields<QueryDomain27LookupArgs, 'id'>>;
  domain28?: Resolver<Maybe<ResolversTypes['Domain28Entity']>, ParentType, ContextType, RequireFields<QueryDomain28Args, 'id'>>;
  domain28List?: Resolver<ResolversTypes['Domain28Connection'], ParentType, ContextType, Partial<QueryDomain28ListArgs>>;
  domain28Lookup?: Resolver<Maybe<ResolversTypes['Domain28Result']>, ParentType, ContextType, RequireFields<QueryDomain28LookupArgs, 'id'>>;
  domain29?: Resolver<Maybe<ResolversTypes['Domain29Entity']>, ParentType, ContextType, RequireFields<QueryDomain29Args, 'id'>>;
  domain29List?: Resolver<ResolversTypes['Domain29Connection'], ParentType, ContextType, Partial<QueryDomain29ListArgs>>;
  domain29Lookup?: Resolver<Maybe<ResolversTypes['Domain29Result']>, ParentType, ContextType, RequireFields<QueryDomain29LookupArgs, 'id'>>;
  domain30?: Resolver<Maybe<ResolversTypes['Domain30Entity']>, ParentType, ContextType, RequireFields<QueryDomain30Args, 'id'>>;
  domain30List?: Resolver<ResolversTypes['Domain30Connection'], ParentType, ContextType, Partial<QueryDomain30ListArgs>>;
  domain30Lookup?: Resolver<Maybe<ResolversTypes['Domain30Result']>, ParentType, ContextType, RequireFields<QueryDomain30LookupArgs, 'id'>>;
  domain31?: Resolver<Maybe<ResolversTypes['Domain31Entity']>, ParentType, ContextType, RequireFields<QueryDomain31Args, 'id'>>;
  domain31List?: Resolver<ResolversTypes['Domain31Connection'], ParentType, ContextType, Partial<QueryDomain31ListArgs>>;
  domain31Lookup?: Resolver<Maybe<ResolversTypes['Domain31Result']>, ParentType, ContextType, RequireFields<QueryDomain31LookupArgs, 'id'>>;
  domain32?: Resolver<Maybe<ResolversTypes['Domain32Entity']>, ParentType, ContextType, RequireFields<QueryDomain32Args, 'id'>>;
  domain32List?: Resolver<ResolversTypes['Domain32Connection'], ParentType, ContextType, Partial<QueryDomain32ListArgs>>;
  domain32Lookup?: Resolver<Maybe<ResolversTypes['Domain32Result']>, ParentType, ContextType, RequireFields<QueryDomain32LookupArgs, 'id'>>;
  domain33?: Resolver<Maybe<ResolversTypes['Domain33Entity']>, ParentType, ContextType, RequireFields<QueryDomain33Args, 'id'>>;
  domain33List?: Resolver<ResolversTypes['Domain33Connection'], ParentType, ContextType, Partial<QueryDomain33ListArgs>>;
  domain33Lookup?: Resolver<Maybe<ResolversTypes['Domain33Result']>, ParentType, ContextType, RequireFields<QueryDomain33LookupArgs, 'id'>>;
  domain34?: Resolver<Maybe<ResolversTypes['Domain34Entity']>, ParentType, ContextType, RequireFields<QueryDomain34Args, 'id'>>;
  domain34List?: Resolver<ResolversTypes['Domain34Connection'], ParentType, ContextType, Partial<QueryDomain34ListArgs>>;
  domain34Lookup?: Resolver<Maybe<ResolversTypes['Domain34Result']>, ParentType, ContextType, RequireFields<QueryDomain34LookupArgs, 'id'>>;
  domain35?: Resolver<Maybe<ResolversTypes['Domain35Entity']>, ParentType, ContextType, RequireFields<QueryDomain35Args, 'id'>>;
  domain35List?: Resolver<ResolversTypes['Domain35Connection'], ParentType, ContextType, Partial<QueryDomain35ListArgs>>;
  domain35Lookup?: Resolver<Maybe<ResolversTypes['Domain35Result']>, ParentType, ContextType, RequireFields<QueryDomain35LookupArgs, 'id'>>;
  domain36?: Resolver<Maybe<ResolversTypes['Domain36Entity']>, ParentType, ContextType, RequireFields<QueryDomain36Args, 'id'>>;
  domain36List?: Resolver<ResolversTypes['Domain36Connection'], ParentType, ContextType, Partial<QueryDomain36ListArgs>>;
  domain36Lookup?: Resolver<Maybe<ResolversTypes['Domain36Result']>, ParentType, ContextType, RequireFields<QueryDomain36LookupArgs, 'id'>>;
  domain37?: Resolver<Maybe<ResolversTypes['Domain37Entity']>, ParentType, ContextType, RequireFields<QueryDomain37Args, 'id'>>;
  domain37List?: Resolver<ResolversTypes['Domain37Connection'], ParentType, ContextType, Partial<QueryDomain37ListArgs>>;
  domain37Lookup?: Resolver<Maybe<ResolversTypes['Domain37Result']>, ParentType, ContextType, RequireFields<QueryDomain37LookupArgs, 'id'>>;
  domain38?: Resolver<Maybe<ResolversTypes['Domain38Entity']>, ParentType, ContextType, RequireFields<QueryDomain38Args, 'id'>>;
  domain38List?: Resolver<ResolversTypes['Domain38Connection'], ParentType, ContextType, Partial<QueryDomain38ListArgs>>;
  domain38Lookup?: Resolver<Maybe<ResolversTypes['Domain38Result']>, ParentType, ContextType, RequireFields<QueryDomain38LookupArgs, 'id'>>;
  domain39?: Resolver<Maybe<ResolversTypes['Domain39Entity']>, ParentType, ContextType, RequireFields<QueryDomain39Args, 'id'>>;
  domain39List?: Resolver<ResolversTypes['Domain39Connection'], ParentType, ContextType, Partial<QueryDomain39ListArgs>>;
  domain39Lookup?: Resolver<Maybe<ResolversTypes['Domain39Result']>, ParentType, ContextType, RequireFields<QueryDomain39LookupArgs, 'id'>>;
  domain40?: Resolver<Maybe<ResolversTypes['Domain40Entity']>, ParentType, ContextType, RequireFields<QueryDomain40Args, 'id'>>;
  domain40List?: Resolver<ResolversTypes['Domain40Connection'], ParentType, ContextType, Partial<QueryDomain40ListArgs>>;
  domain40Lookup?: Resolver<Maybe<ResolversTypes['Domain40Result']>, ParentType, ContextType, RequireFields<QueryDomain40LookupArgs, 'id'>>;
  domain41?: Resolver<Maybe<ResolversTypes['Domain41Entity']>, ParentType, ContextType, RequireFields<QueryDomain41Args, 'id'>>;
  domain41List?: Resolver<ResolversTypes['Domain41Connection'], ParentType, ContextType, Partial<QueryDomain41ListArgs>>;
  domain41Lookup?: Resolver<Maybe<ResolversTypes['Domain41Result']>, ParentType, ContextType, RequireFields<QueryDomain41LookupArgs, 'id'>>;
  domain42?: Resolver<Maybe<ResolversTypes['Domain42Entity']>, ParentType, ContextType, RequireFields<QueryDomain42Args, 'id'>>;
  domain42List?: Resolver<ResolversTypes['Domain42Connection'], ParentType, ContextType, Partial<QueryDomain42ListArgs>>;
  domain42Lookup?: Resolver<Maybe<ResolversTypes['Domain42Result']>, ParentType, ContextType, RequireFields<QueryDomain42LookupArgs, 'id'>>;
  domain43?: Resolver<Maybe<ResolversTypes['Domain43Entity']>, ParentType, ContextType, RequireFields<QueryDomain43Args, 'id'>>;
  domain43List?: Resolver<ResolversTypes['Domain43Connection'], ParentType, ContextType, Partial<QueryDomain43ListArgs>>;
  domain43Lookup?: Resolver<Maybe<ResolversTypes['Domain43Result']>, ParentType, ContextType, RequireFields<QueryDomain43LookupArgs, 'id'>>;
  domain44?: Resolver<Maybe<ResolversTypes['Domain44Entity']>, ParentType, ContextType, RequireFields<QueryDomain44Args, 'id'>>;
  domain44List?: Resolver<ResolversTypes['Domain44Connection'], ParentType, ContextType, Partial<QueryDomain44ListArgs>>;
  domain44Lookup?: Resolver<Maybe<ResolversTypes['Domain44Result']>, ParentType, ContextType, RequireFields<QueryDomain44LookupArgs, 'id'>>;
  domain45?: Resolver<Maybe<ResolversTypes['Domain45Entity']>, ParentType, ContextType, RequireFields<QueryDomain45Args, 'id'>>;
  domain45List?: Resolver<ResolversTypes['Domain45Connection'], ParentType, ContextType, Partial<QueryDomain45ListArgs>>;
  domain45Lookup?: Resolver<Maybe<ResolversTypes['Domain45Result']>, ParentType, ContextType, RequireFields<QueryDomain45LookupArgs, 'id'>>;
  domain46?: Resolver<Maybe<ResolversTypes['Domain46Entity']>, ParentType, ContextType, RequireFields<QueryDomain46Args, 'id'>>;
  domain46List?: Resolver<ResolversTypes['Domain46Connection'], ParentType, ContextType, Partial<QueryDomain46ListArgs>>;
  domain46Lookup?: Resolver<Maybe<ResolversTypes['Domain46Result']>, ParentType, ContextType, RequireFields<QueryDomain46LookupArgs, 'id'>>;
  domain47?: Resolver<Maybe<ResolversTypes['Domain47Entity']>, ParentType, ContextType, RequireFields<QueryDomain47Args, 'id'>>;
  domain47List?: Resolver<ResolversTypes['Domain47Connection'], ParentType, ContextType, Partial<QueryDomain47ListArgs>>;
  domain47Lookup?: Resolver<Maybe<ResolversTypes['Domain47Result']>, ParentType, ContextType, RequireFields<QueryDomain47LookupArgs, 'id'>>;
  domain48?: Resolver<Maybe<ResolversTypes['Domain48Entity']>, ParentType, ContextType, RequireFields<QueryDomain48Args, 'id'>>;
  domain48List?: Resolver<ResolversTypes['Domain48Connection'], ParentType, ContextType, Partial<QueryDomain48ListArgs>>;
  domain48Lookup?: Resolver<Maybe<ResolversTypes['Domain48Result']>, ParentType, ContextType, RequireFields<QueryDomain48LookupArgs, 'id'>>;
  domain49?: Resolver<Maybe<ResolversTypes['Domain49Entity']>, ParentType, ContextType, RequireFields<QueryDomain49Args, 'id'>>;
  domain49List?: Resolver<ResolversTypes['Domain49Connection'], ParentType, ContextType, Partial<QueryDomain49ListArgs>>;
  domain49Lookup?: Resolver<Maybe<ResolversTypes['Domain49Result']>, ParentType, ContextType, RequireFields<QueryDomain49LookupArgs, 'id'>>;
  domain50?: Resolver<Maybe<ResolversTypes['Domain50Entity']>, ParentType, ContextType, RequireFields<QueryDomain50Args, 'id'>>;
  domain50List?: Resolver<ResolversTypes['Domain50Connection'], ParentType, ContextType, Partial<QueryDomain50ListArgs>>;
  domain50Lookup?: Resolver<Maybe<ResolversTypes['Domain50Result']>, ParentType, ContextType, RequireFields<QueryDomain50LookupArgs, 'id'>>;
  domain51?: Resolver<Maybe<ResolversTypes['Domain51Entity']>, ParentType, ContextType, RequireFields<QueryDomain51Args, 'id'>>;
  domain51List?: Resolver<ResolversTypes['Domain51Connection'], ParentType, ContextType, Partial<QueryDomain51ListArgs>>;
  domain51Lookup?: Resolver<Maybe<ResolversTypes['Domain51Result']>, ParentType, ContextType, RequireFields<QueryDomain51LookupArgs, 'id'>>;
  domain52?: Resolver<Maybe<ResolversTypes['Domain52Entity']>, ParentType, ContextType, RequireFields<QueryDomain52Args, 'id'>>;
  domain52List?: Resolver<ResolversTypes['Domain52Connection'], ParentType, ContextType, Partial<QueryDomain52ListArgs>>;
  domain52Lookup?: Resolver<Maybe<ResolversTypes['Domain52Result']>, ParentType, ContextType, RequireFields<QueryDomain52LookupArgs, 'id'>>;
  domain53?: Resolver<Maybe<ResolversTypes['Domain53Entity']>, ParentType, ContextType, RequireFields<QueryDomain53Args, 'id'>>;
  domain53List?: Resolver<ResolversTypes['Domain53Connection'], ParentType, ContextType, Partial<QueryDomain53ListArgs>>;
  domain53Lookup?: Resolver<Maybe<ResolversTypes['Domain53Result']>, ParentType, ContextType, RequireFields<QueryDomain53LookupArgs, 'id'>>;
  domain54?: Resolver<Maybe<ResolversTypes['Domain54Entity']>, ParentType, ContextType, RequireFields<QueryDomain54Args, 'id'>>;
  domain54List?: Resolver<ResolversTypes['Domain54Connection'], ParentType, ContextType, Partial<QueryDomain54ListArgs>>;
  domain54Lookup?: Resolver<Maybe<ResolversTypes['Domain54Result']>, ParentType, ContextType, RequireFields<QueryDomain54LookupArgs, 'id'>>;
  domain55?: Resolver<Maybe<ResolversTypes['Domain55Entity']>, ParentType, ContextType, RequireFields<QueryDomain55Args, 'id'>>;
  domain55List?: Resolver<ResolversTypes['Domain55Connection'], ParentType, ContextType, Partial<QueryDomain55ListArgs>>;
  domain55Lookup?: Resolver<Maybe<ResolversTypes['Domain55Result']>, ParentType, ContextType, RequireFields<QueryDomain55LookupArgs, 'id'>>;
  domain56?: Resolver<Maybe<ResolversTypes['Domain56Entity']>, ParentType, ContextType, RequireFields<QueryDomain56Args, 'id'>>;
  domain56List?: Resolver<ResolversTypes['Domain56Connection'], ParentType, ContextType, Partial<QueryDomain56ListArgs>>;
  domain56Lookup?: Resolver<Maybe<ResolversTypes['Domain56Result']>, ParentType, ContextType, RequireFields<QueryDomain56LookupArgs, 'id'>>;
  domain57?: Resolver<Maybe<ResolversTypes['Domain57Entity']>, ParentType, ContextType, RequireFields<QueryDomain57Args, 'id'>>;
  domain57List?: Resolver<ResolversTypes['Domain57Connection'], ParentType, ContextType, Partial<QueryDomain57ListArgs>>;
  domain57Lookup?: Resolver<Maybe<ResolversTypes['Domain57Result']>, ParentType, ContextType, RequireFields<QueryDomain57LookupArgs, 'id'>>;
  domain58?: Resolver<Maybe<ResolversTypes['Domain58Entity']>, ParentType, ContextType, RequireFields<QueryDomain58Args, 'id'>>;
  domain58List?: Resolver<ResolversTypes['Domain58Connection'], ParentType, ContextType, Partial<QueryDomain58ListArgs>>;
  domain58Lookup?: Resolver<Maybe<ResolversTypes['Domain58Result']>, ParentType, ContextType, RequireFields<QueryDomain58LookupArgs, 'id'>>;
  domain59?: Resolver<Maybe<ResolversTypes['Domain59Entity']>, ParentType, ContextType, RequireFields<QueryDomain59Args, 'id'>>;
  domain59List?: Resolver<ResolversTypes['Domain59Connection'], ParentType, ContextType, Partial<QueryDomain59ListArgs>>;
  domain59Lookup?: Resolver<Maybe<ResolversTypes['Domain59Result']>, ParentType, ContextType, RequireFields<QueryDomain59LookupArgs, 'id'>>;
  domain60?: Resolver<Maybe<ResolversTypes['Domain60Entity']>, ParentType, ContextType, RequireFields<QueryDomain60Args, 'id'>>;
  domain60List?: Resolver<ResolversTypes['Domain60Connection'], ParentType, ContextType, Partial<QueryDomain60ListArgs>>;
  domain60Lookup?: Resolver<Maybe<ResolversTypes['Domain60Result']>, ParentType, ContextType, RequireFields<QueryDomain60LookupArgs, 'id'>>;
  domain61?: Resolver<Maybe<ResolversTypes['Domain61Entity']>, ParentType, ContextType, RequireFields<QueryDomain61Args, 'id'>>;
  domain61List?: Resolver<ResolversTypes['Domain61Connection'], ParentType, ContextType, Partial<QueryDomain61ListArgs>>;
  domain61Lookup?: Resolver<Maybe<ResolversTypes['Domain61Result']>, ParentType, ContextType, RequireFields<QueryDomain61LookupArgs, 'id'>>;
  health?: Resolver<ResolversTypes['HealthCheck'], ParentType, ContextType>;
  node?: Resolver<Maybe<ResolversTypes['Node']>, ParentType, ContextType, RequireFields<QueryNodeArgs, 'id'>>;
}>;

export type SubscriptionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Subscription'] = ResolversParentTypes['Subscription']> = ResolversObject<{
  domain01Changed?: SubscriptionResolver<ResolversTypes['Domain01Event'], "domain01Changed", ParentType, ContextType, RequireFields<SubscriptionDomain01ChangedArgs, 'id'>>;
  domain02Changed?: SubscriptionResolver<ResolversTypes['Domain02Event'], "domain02Changed", ParentType, ContextType, RequireFields<SubscriptionDomain02ChangedArgs, 'id'>>;
  domain03Changed?: SubscriptionResolver<ResolversTypes['Domain03Event'], "domain03Changed", ParentType, ContextType, RequireFields<SubscriptionDomain03ChangedArgs, 'id'>>;
  domain04Changed?: SubscriptionResolver<ResolversTypes['Domain04Event'], "domain04Changed", ParentType, ContextType, RequireFields<SubscriptionDomain04ChangedArgs, 'id'>>;
  domain05Changed?: SubscriptionResolver<ResolversTypes['Domain05Event'], "domain05Changed", ParentType, ContextType, RequireFields<SubscriptionDomain05ChangedArgs, 'id'>>;
  domain06Changed?: SubscriptionResolver<ResolversTypes['Domain06Event'], "domain06Changed", ParentType, ContextType, RequireFields<SubscriptionDomain06ChangedArgs, 'id'>>;
  domain07Changed?: SubscriptionResolver<ResolversTypes['Domain07Event'], "domain07Changed", ParentType, ContextType, RequireFields<SubscriptionDomain07ChangedArgs, 'id'>>;
  domain08Changed?: SubscriptionResolver<ResolversTypes['Domain08Event'], "domain08Changed", ParentType, ContextType, RequireFields<SubscriptionDomain08ChangedArgs, 'id'>>;
  domain09Changed?: SubscriptionResolver<ResolversTypes['Domain09Event'], "domain09Changed", ParentType, ContextType, RequireFields<SubscriptionDomain09ChangedArgs, 'id'>>;
  domain10Changed?: SubscriptionResolver<ResolversTypes['Domain10Event'], "domain10Changed", ParentType, ContextType, RequireFields<SubscriptionDomain10ChangedArgs, 'id'>>;
  domain11Changed?: SubscriptionResolver<ResolversTypes['Domain11Event'], "domain11Changed", ParentType, ContextType, RequireFields<SubscriptionDomain11ChangedArgs, 'id'>>;
  domain12Changed?: SubscriptionResolver<ResolversTypes['Domain12Event'], "domain12Changed", ParentType, ContextType, RequireFields<SubscriptionDomain12ChangedArgs, 'id'>>;
  domain13Changed?: SubscriptionResolver<ResolversTypes['Domain13Event'], "domain13Changed", ParentType, ContextType, RequireFields<SubscriptionDomain13ChangedArgs, 'id'>>;
  domain14Changed?: SubscriptionResolver<ResolversTypes['Domain14Event'], "domain14Changed", ParentType, ContextType, RequireFields<SubscriptionDomain14ChangedArgs, 'id'>>;
  domain15Changed?: SubscriptionResolver<ResolversTypes['Domain15Event'], "domain15Changed", ParentType, ContextType, RequireFields<SubscriptionDomain15ChangedArgs, 'id'>>;
  domain16Changed?: SubscriptionResolver<ResolversTypes['Domain16Event'], "domain16Changed", ParentType, ContextType, RequireFields<SubscriptionDomain16ChangedArgs, 'id'>>;
  domain17Changed?: SubscriptionResolver<ResolversTypes['Domain17Event'], "domain17Changed", ParentType, ContextType, RequireFields<SubscriptionDomain17ChangedArgs, 'id'>>;
  domain18Changed?: SubscriptionResolver<ResolversTypes['Domain18Event'], "domain18Changed", ParentType, ContextType, RequireFields<SubscriptionDomain18ChangedArgs, 'id'>>;
  domain19Changed?: SubscriptionResolver<ResolversTypes['Domain19Event'], "domain19Changed", ParentType, ContextType, RequireFields<SubscriptionDomain19ChangedArgs, 'id'>>;
  domain20Changed?: SubscriptionResolver<ResolversTypes['Domain20Event'], "domain20Changed", ParentType, ContextType, RequireFields<SubscriptionDomain20ChangedArgs, 'id'>>;
}>;

export interface UuidScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['UUID'], any> {
  name: 'UUID';
}

export type Resolvers<ContextType = any> = ResolversObject<{
  AuditMeta?: AuditMetaResolvers<ContextType>;
  BatchStats?: BatchStatsResolvers<ContextType>;
  DateTime?: GraphQLScalarType;
  Decimal?: GraphQLScalarType;
  Domain01Connection?: Domain01ConnectionResolvers<ContextType>;
  Domain01Edge?: Domain01EdgeResolvers<ContextType>;
  Domain01Entity?: Domain01EntityResolvers<ContextType>;
  Domain01Event?: Domain01EventResolvers<ContextType>;
  Domain01Result?: Domain01ResultResolvers<ContextType>;
  Domain02Connection?: Domain02ConnectionResolvers<ContextType>;
  Domain02Edge?: Domain02EdgeResolvers<ContextType>;
  Domain02Entity?: Domain02EntityResolvers<ContextType>;
  Domain02Event?: Domain02EventResolvers<ContextType>;
  Domain02Result?: Domain02ResultResolvers<ContextType>;
  Domain03Connection?: Domain03ConnectionResolvers<ContextType>;
  Domain03Edge?: Domain03EdgeResolvers<ContextType>;
  Domain03Entity?: Domain03EntityResolvers<ContextType>;
  Domain03Event?: Domain03EventResolvers<ContextType>;
  Domain03Result?: Domain03ResultResolvers<ContextType>;
  Domain04Connection?: Domain04ConnectionResolvers<ContextType>;
  Domain04Edge?: Domain04EdgeResolvers<ContextType>;
  Domain04Entity?: Domain04EntityResolvers<ContextType>;
  Domain04Event?: Domain04EventResolvers<ContextType>;
  Domain04Result?: Domain04ResultResolvers<ContextType>;
  Domain05Connection?: Domain05ConnectionResolvers<ContextType>;
  Domain05Edge?: Domain05EdgeResolvers<ContextType>;
  Domain05Entity?: Domain05EntityResolvers<ContextType>;
  Domain05Event?: Domain05EventResolvers<ContextType>;
  Domain05Result?: Domain05ResultResolvers<ContextType>;
  Domain06Connection?: Domain06ConnectionResolvers<ContextType>;
  Domain06Edge?: Domain06EdgeResolvers<ContextType>;
  Domain06Entity?: Domain06EntityResolvers<ContextType>;
  Domain06Event?: Domain06EventResolvers<ContextType>;
  Domain06Result?: Domain06ResultResolvers<ContextType>;
  Domain07Connection?: Domain07ConnectionResolvers<ContextType>;
  Domain07Edge?: Domain07EdgeResolvers<ContextType>;
  Domain07Entity?: Domain07EntityResolvers<ContextType>;
  Domain07Event?: Domain07EventResolvers<ContextType>;
  Domain07Result?: Domain07ResultResolvers<ContextType>;
  Domain08Connection?: Domain08ConnectionResolvers<ContextType>;
  Domain08Edge?: Domain08EdgeResolvers<ContextType>;
  Domain08Entity?: Domain08EntityResolvers<ContextType>;
  Domain08Event?: Domain08EventResolvers<ContextType>;
  Domain08Result?: Domain08ResultResolvers<ContextType>;
  Domain09Connection?: Domain09ConnectionResolvers<ContextType>;
  Domain09Edge?: Domain09EdgeResolvers<ContextType>;
  Domain09Entity?: Domain09EntityResolvers<ContextType>;
  Domain09Event?: Domain09EventResolvers<ContextType>;
  Domain09Result?: Domain09ResultResolvers<ContextType>;
  Domain10Connection?: Domain10ConnectionResolvers<ContextType>;
  Domain10Edge?: Domain10EdgeResolvers<ContextType>;
  Domain10Entity?: Domain10EntityResolvers<ContextType>;
  Domain10Event?: Domain10EventResolvers<ContextType>;
  Domain10Result?: Domain10ResultResolvers<ContextType>;
  Domain11Connection?: Domain11ConnectionResolvers<ContextType>;
  Domain11Edge?: Domain11EdgeResolvers<ContextType>;
  Domain11Entity?: Domain11EntityResolvers<ContextType>;
  Domain11Event?: Domain11EventResolvers<ContextType>;
  Domain11Result?: Domain11ResultResolvers<ContextType>;
  Domain12Connection?: Domain12ConnectionResolvers<ContextType>;
  Domain12Edge?: Domain12EdgeResolvers<ContextType>;
  Domain12Entity?: Domain12EntityResolvers<ContextType>;
  Domain12Event?: Domain12EventResolvers<ContextType>;
  Domain12Result?: Domain12ResultResolvers<ContextType>;
  Domain13Connection?: Domain13ConnectionResolvers<ContextType>;
  Domain13Edge?: Domain13EdgeResolvers<ContextType>;
  Domain13Entity?: Domain13EntityResolvers<ContextType>;
  Domain13Event?: Domain13EventResolvers<ContextType>;
  Domain13Result?: Domain13ResultResolvers<ContextType>;
  Domain14Connection?: Domain14ConnectionResolvers<ContextType>;
  Domain14Edge?: Domain14EdgeResolvers<ContextType>;
  Domain14Entity?: Domain14EntityResolvers<ContextType>;
  Domain14Event?: Domain14EventResolvers<ContextType>;
  Domain14Result?: Domain14ResultResolvers<ContextType>;
  Domain15Connection?: Domain15ConnectionResolvers<ContextType>;
  Domain15Edge?: Domain15EdgeResolvers<ContextType>;
  Domain15Entity?: Domain15EntityResolvers<ContextType>;
  Domain15Event?: Domain15EventResolvers<ContextType>;
  Domain15Result?: Domain15ResultResolvers<ContextType>;
  Domain16Connection?: Domain16ConnectionResolvers<ContextType>;
  Domain16Edge?: Domain16EdgeResolvers<ContextType>;
  Domain16Entity?: Domain16EntityResolvers<ContextType>;
  Domain16Event?: Domain16EventResolvers<ContextType>;
  Domain16Result?: Domain16ResultResolvers<ContextType>;
  Domain17Connection?: Domain17ConnectionResolvers<ContextType>;
  Domain17Edge?: Domain17EdgeResolvers<ContextType>;
  Domain17Entity?: Domain17EntityResolvers<ContextType>;
  Domain17Event?: Domain17EventResolvers<ContextType>;
  Domain17Result?: Domain17ResultResolvers<ContextType>;
  Domain18Connection?: Domain18ConnectionResolvers<ContextType>;
  Domain18Edge?: Domain18EdgeResolvers<ContextType>;
  Domain18Entity?: Domain18EntityResolvers<ContextType>;
  Domain18Event?: Domain18EventResolvers<ContextType>;
  Domain18Result?: Domain18ResultResolvers<ContextType>;
  Domain19Connection?: Domain19ConnectionResolvers<ContextType>;
  Domain19Edge?: Domain19EdgeResolvers<ContextType>;
  Domain19Entity?: Domain19EntityResolvers<ContextType>;
  Domain19Event?: Domain19EventResolvers<ContextType>;
  Domain19Result?: Domain19ResultResolvers<ContextType>;
  Domain20Connection?: Domain20ConnectionResolvers<ContextType>;
  Domain20Edge?: Domain20EdgeResolvers<ContextType>;
  Domain20Entity?: Domain20EntityResolvers<ContextType>;
  Domain20Event?: Domain20EventResolvers<ContextType>;
  Domain20Result?: Domain20ResultResolvers<ContextType>;
  Domain21Connection?: Domain21ConnectionResolvers<ContextType>;
  Domain21Edge?: Domain21EdgeResolvers<ContextType>;
  Domain21Entity?: Domain21EntityResolvers<ContextType>;
  Domain21Event?: Domain21EventResolvers<ContextType>;
  Domain21Result?: Domain21ResultResolvers<ContextType>;
  Domain22Connection?: Domain22ConnectionResolvers<ContextType>;
  Domain22Edge?: Domain22EdgeResolvers<ContextType>;
  Domain22Entity?: Domain22EntityResolvers<ContextType>;
  Domain22Event?: Domain22EventResolvers<ContextType>;
  Domain22Result?: Domain22ResultResolvers<ContextType>;
  Domain23Connection?: Domain23ConnectionResolvers<ContextType>;
  Domain23Edge?: Domain23EdgeResolvers<ContextType>;
  Domain23Entity?: Domain23EntityResolvers<ContextType>;
  Domain23Event?: Domain23EventResolvers<ContextType>;
  Domain23Result?: Domain23ResultResolvers<ContextType>;
  Domain24Connection?: Domain24ConnectionResolvers<ContextType>;
  Domain24Edge?: Domain24EdgeResolvers<ContextType>;
  Domain24Entity?: Domain24EntityResolvers<ContextType>;
  Domain24Event?: Domain24EventResolvers<ContextType>;
  Domain24Result?: Domain24ResultResolvers<ContextType>;
  Domain25Connection?: Domain25ConnectionResolvers<ContextType>;
  Domain25Edge?: Domain25EdgeResolvers<ContextType>;
  Domain25Entity?: Domain25EntityResolvers<ContextType>;
  Domain25Event?: Domain25EventResolvers<ContextType>;
  Domain25Result?: Domain25ResultResolvers<ContextType>;
  Domain26Connection?: Domain26ConnectionResolvers<ContextType>;
  Domain26Edge?: Domain26EdgeResolvers<ContextType>;
  Domain26Entity?: Domain26EntityResolvers<ContextType>;
  Domain26Event?: Domain26EventResolvers<ContextType>;
  Domain26Result?: Domain26ResultResolvers<ContextType>;
  Domain27Connection?: Domain27ConnectionResolvers<ContextType>;
  Domain27Edge?: Domain27EdgeResolvers<ContextType>;
  Domain27Entity?: Domain27EntityResolvers<ContextType>;
  Domain27Event?: Domain27EventResolvers<ContextType>;
  Domain27Result?: Domain27ResultResolvers<ContextType>;
  Domain28Connection?: Domain28ConnectionResolvers<ContextType>;
  Domain28Edge?: Domain28EdgeResolvers<ContextType>;
  Domain28Entity?: Domain28EntityResolvers<ContextType>;
  Domain28Event?: Domain28EventResolvers<ContextType>;
  Domain28Result?: Domain28ResultResolvers<ContextType>;
  Domain29Connection?: Domain29ConnectionResolvers<ContextType>;
  Domain29Edge?: Domain29EdgeResolvers<ContextType>;
  Domain29Entity?: Domain29EntityResolvers<ContextType>;
  Domain29Event?: Domain29EventResolvers<ContextType>;
  Domain29Result?: Domain29ResultResolvers<ContextType>;
  Domain30Connection?: Domain30ConnectionResolvers<ContextType>;
  Domain30Edge?: Domain30EdgeResolvers<ContextType>;
  Domain30Entity?: Domain30EntityResolvers<ContextType>;
  Domain30Event?: Domain30EventResolvers<ContextType>;
  Domain30Result?: Domain30ResultResolvers<ContextType>;
  Domain31Connection?: Domain31ConnectionResolvers<ContextType>;
  Domain31Edge?: Domain31EdgeResolvers<ContextType>;
  Domain31Entity?: Domain31EntityResolvers<ContextType>;
  Domain31Event?: Domain31EventResolvers<ContextType>;
  Domain31Result?: Domain31ResultResolvers<ContextType>;
  Domain32Connection?: Domain32ConnectionResolvers<ContextType>;
  Domain32Edge?: Domain32EdgeResolvers<ContextType>;
  Domain32Entity?: Domain32EntityResolvers<ContextType>;
  Domain32Event?: Domain32EventResolvers<ContextType>;
  Domain32Result?: Domain32ResultResolvers<ContextType>;
  Domain33Connection?: Domain33ConnectionResolvers<ContextType>;
  Domain33Edge?: Domain33EdgeResolvers<ContextType>;
  Domain33Entity?: Domain33EntityResolvers<ContextType>;
  Domain33Event?: Domain33EventResolvers<ContextType>;
  Domain33Result?: Domain33ResultResolvers<ContextType>;
  Domain34Connection?: Domain34ConnectionResolvers<ContextType>;
  Domain34Edge?: Domain34EdgeResolvers<ContextType>;
  Domain34Entity?: Domain34EntityResolvers<ContextType>;
  Domain34Event?: Domain34EventResolvers<ContextType>;
  Domain34Result?: Domain34ResultResolvers<ContextType>;
  Domain35Connection?: Domain35ConnectionResolvers<ContextType>;
  Domain35Edge?: Domain35EdgeResolvers<ContextType>;
  Domain35Entity?: Domain35EntityResolvers<ContextType>;
  Domain35Event?: Domain35EventResolvers<ContextType>;
  Domain35Result?: Domain35ResultResolvers<ContextType>;
  Domain36Connection?: Domain36ConnectionResolvers<ContextType>;
  Domain36Edge?: Domain36EdgeResolvers<ContextType>;
  Domain36Entity?: Domain36EntityResolvers<ContextType>;
  Domain36Event?: Domain36EventResolvers<ContextType>;
  Domain36Result?: Domain36ResultResolvers<ContextType>;
  Domain37Connection?: Domain37ConnectionResolvers<ContextType>;
  Domain37Edge?: Domain37EdgeResolvers<ContextType>;
  Domain37Entity?: Domain37EntityResolvers<ContextType>;
  Domain37Event?: Domain37EventResolvers<ContextType>;
  Domain37Result?: Domain37ResultResolvers<ContextType>;
  Domain38Connection?: Domain38ConnectionResolvers<ContextType>;
  Domain38Edge?: Domain38EdgeResolvers<ContextType>;
  Domain38Entity?: Domain38EntityResolvers<ContextType>;
  Domain38Event?: Domain38EventResolvers<ContextType>;
  Domain38Result?: Domain38ResultResolvers<ContextType>;
  Domain39Connection?: Domain39ConnectionResolvers<ContextType>;
  Domain39Edge?: Domain39EdgeResolvers<ContextType>;
  Domain39Entity?: Domain39EntityResolvers<ContextType>;
  Domain39Event?: Domain39EventResolvers<ContextType>;
  Domain39Result?: Domain39ResultResolvers<ContextType>;
  Domain40Connection?: Domain40ConnectionResolvers<ContextType>;
  Domain40Edge?: Domain40EdgeResolvers<ContextType>;
  Domain40Entity?: Domain40EntityResolvers<ContextType>;
  Domain40Event?: Domain40EventResolvers<ContextType>;
  Domain40Result?: Domain40ResultResolvers<ContextType>;
  Domain41Connection?: Domain41ConnectionResolvers<ContextType>;
  Domain41Edge?: Domain41EdgeResolvers<ContextType>;
  Domain41Entity?: Domain41EntityResolvers<ContextType>;
  Domain41Event?: Domain41EventResolvers<ContextType>;
  Domain41Result?: Domain41ResultResolvers<ContextType>;
  Domain42Connection?: Domain42ConnectionResolvers<ContextType>;
  Domain42Edge?: Domain42EdgeResolvers<ContextType>;
  Domain42Entity?: Domain42EntityResolvers<ContextType>;
  Domain42Event?: Domain42EventResolvers<ContextType>;
  Domain42Result?: Domain42ResultResolvers<ContextType>;
  Domain43Connection?: Domain43ConnectionResolvers<ContextType>;
  Domain43Edge?: Domain43EdgeResolvers<ContextType>;
  Domain43Entity?: Domain43EntityResolvers<ContextType>;
  Domain43Event?: Domain43EventResolvers<ContextType>;
  Domain43Result?: Domain43ResultResolvers<ContextType>;
  Domain44Connection?: Domain44ConnectionResolvers<ContextType>;
  Domain44Edge?: Domain44EdgeResolvers<ContextType>;
  Domain44Entity?: Domain44EntityResolvers<ContextType>;
  Domain44Event?: Domain44EventResolvers<ContextType>;
  Domain44Result?: Domain44ResultResolvers<ContextType>;
  Domain45Connection?: Domain45ConnectionResolvers<ContextType>;
  Domain45Edge?: Domain45EdgeResolvers<ContextType>;
  Domain45Entity?: Domain45EntityResolvers<ContextType>;
  Domain45Event?: Domain45EventResolvers<ContextType>;
  Domain45Result?: Domain45ResultResolvers<ContextType>;
  Domain46Connection?: Domain46ConnectionResolvers<ContextType>;
  Domain46Edge?: Domain46EdgeResolvers<ContextType>;
  Domain46Entity?: Domain46EntityResolvers<ContextType>;
  Domain46Event?: Domain46EventResolvers<ContextType>;
  Domain46Result?: Domain46ResultResolvers<ContextType>;
  Domain47Connection?: Domain47ConnectionResolvers<ContextType>;
  Domain47Edge?: Domain47EdgeResolvers<ContextType>;
  Domain47Entity?: Domain47EntityResolvers<ContextType>;
  Domain47Event?: Domain47EventResolvers<ContextType>;
  Domain47Result?: Domain47ResultResolvers<ContextType>;
  Domain48Connection?: Domain48ConnectionResolvers<ContextType>;
  Domain48Edge?: Domain48EdgeResolvers<ContextType>;
  Domain48Entity?: Domain48EntityResolvers<ContextType>;
  Domain48Event?: Domain48EventResolvers<ContextType>;
  Domain48Result?: Domain48ResultResolvers<ContextType>;
  Domain49Connection?: Domain49ConnectionResolvers<ContextType>;
  Domain49Edge?: Domain49EdgeResolvers<ContextType>;
  Domain49Entity?: Domain49EntityResolvers<ContextType>;
  Domain49Event?: Domain49EventResolvers<ContextType>;
  Domain49Result?: Domain49ResultResolvers<ContextType>;
  Domain50Connection?: Domain50ConnectionResolvers<ContextType>;
  Domain50Edge?: Domain50EdgeResolvers<ContextType>;
  Domain50Entity?: Domain50EntityResolvers<ContextType>;
  Domain50Event?: Domain50EventResolvers<ContextType>;
  Domain50Result?: Domain50ResultResolvers<ContextType>;
  Domain51Connection?: Domain51ConnectionResolvers<ContextType>;
  Domain51Edge?: Domain51EdgeResolvers<ContextType>;
  Domain51Entity?: Domain51EntityResolvers<ContextType>;
  Domain51Event?: Domain51EventResolvers<ContextType>;
  Domain51Result?: Domain51ResultResolvers<ContextType>;
  Domain52Connection?: Domain52ConnectionResolvers<ContextType>;
  Domain52Edge?: Domain52EdgeResolvers<ContextType>;
  Domain52Entity?: Domain52EntityResolvers<ContextType>;
  Domain52Event?: Domain52EventResolvers<ContextType>;
  Domain52Result?: Domain52ResultResolvers<ContextType>;
  Domain53Connection?: Domain53ConnectionResolvers<ContextType>;
  Domain53Edge?: Domain53EdgeResolvers<ContextType>;
  Domain53Entity?: Domain53EntityResolvers<ContextType>;
  Domain53Event?: Domain53EventResolvers<ContextType>;
  Domain53Result?: Domain53ResultResolvers<ContextType>;
  Domain54Connection?: Domain54ConnectionResolvers<ContextType>;
  Domain54Edge?: Domain54EdgeResolvers<ContextType>;
  Domain54Entity?: Domain54EntityResolvers<ContextType>;
  Domain54Event?: Domain54EventResolvers<ContextType>;
  Domain54Result?: Domain54ResultResolvers<ContextType>;
  Domain55Connection?: Domain55ConnectionResolvers<ContextType>;
  Domain55Edge?: Domain55EdgeResolvers<ContextType>;
  Domain55Entity?: Domain55EntityResolvers<ContextType>;
  Domain55Event?: Domain55EventResolvers<ContextType>;
  Domain55Result?: Domain55ResultResolvers<ContextType>;
  Domain56Connection?: Domain56ConnectionResolvers<ContextType>;
  Domain56Edge?: Domain56EdgeResolvers<ContextType>;
  Domain56Entity?: Domain56EntityResolvers<ContextType>;
  Domain56Event?: Domain56EventResolvers<ContextType>;
  Domain56Result?: Domain56ResultResolvers<ContextType>;
  Domain57Connection?: Domain57ConnectionResolvers<ContextType>;
  Domain57Edge?: Domain57EdgeResolvers<ContextType>;
  Domain57Entity?: Domain57EntityResolvers<ContextType>;
  Domain57Event?: Domain57EventResolvers<ContextType>;
  Domain57Result?: Domain57ResultResolvers<ContextType>;
  Domain58Connection?: Domain58ConnectionResolvers<ContextType>;
  Domain58Edge?: Domain58EdgeResolvers<ContextType>;
  Domain58Entity?: Domain58EntityResolvers<ContextType>;
  Domain58Event?: Domain58EventResolvers<ContextType>;
  Domain58Result?: Domain58ResultResolvers<ContextType>;
  Domain59Connection?: Domain59ConnectionResolvers<ContextType>;
  Domain59Edge?: Domain59EdgeResolvers<ContextType>;
  Domain59Entity?: Domain59EntityResolvers<ContextType>;
  Domain59Event?: Domain59EventResolvers<ContextType>;
  Domain59Result?: Domain59ResultResolvers<ContextType>;
  Domain60Connection?: Domain60ConnectionResolvers<ContextType>;
  Domain60Edge?: Domain60EdgeResolvers<ContextType>;
  Domain60Entity?: Domain60EntityResolvers<ContextType>;
  Domain60Event?: Domain60EventResolvers<ContextType>;
  Domain60Result?: Domain60ResultResolvers<ContextType>;
  Domain61Connection?: Domain61ConnectionResolvers<ContextType>;
  Domain61Edge?: Domain61EdgeResolvers<ContextType>;
  Domain61Entity?: Domain61EntityResolvers<ContextType>;
  Domain61Event?: Domain61EventResolvers<ContextType>;
  Domain61Result?: Domain61ResultResolvers<ContextType>;
  HealthCheck?: HealthCheckResolvers<ContextType>;
  JSON?: GraphQLScalarType;
  Mutation?: MutationResolvers<ContextType>;
  Node?: NodeResolvers<ContextType>;
  PageInfo?: PageInfoResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  Subscription?: SubscriptionResolvers<ContextType>;
  UUID?: GraphQLScalarType;
}>;

