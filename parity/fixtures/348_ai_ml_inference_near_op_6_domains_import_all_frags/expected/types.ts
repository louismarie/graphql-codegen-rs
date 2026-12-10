import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  BigInt: { input: string; output: string; }
  DateTime: { input: string; output: string; }
  JSON: { input: Record<string, unknown>; output: Record<string, unknown>; }
};

export type ComputeResource = {
  id: Scalars['ID']['output'];
  region: Scalars['String']['output'];
};

export enum DeploymentState {
  Draining = 'DRAINING',
  Provisioning = 'PROVISIONING',
  Ready = 'READY',
  Scaling = 'SCALING'
}

export type EndpointConnection = {
  __typename?: 'EndpointConnection';
  edges: Array<EndpointEdge>;
  nodes: Array<InferenceEndpoint>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type EndpointEdge = {
  __typename?: 'EndpointEdge';
  cursor: Scalars['String']['output'];
  node: InferenceEndpoint;
};

export type InferenceEndpoint = ComputeResource & {
  __typename?: 'InferenceEndpoint';
  config: Scalars['JSON']['output'];
  id: Scalars['ID']['output'];
  modelName: Scalars['String']['output'];
  region: Scalars['String']['output'];
  state: DeploymentState;
  tokensProcessed: Scalars['BigInt']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type ModelTargetInput =
  { alias: Scalars['String']['input']; modelId?: never; }
  |  { alias?: never; modelId: Scalars['ID']['input']; };

export type Mutation = {
  __typename?: 'Mutation';
  scaleEndpoint: InferenceEndpoint;
};


export type MutationScaleEndpointArgs = {
  minReplicas: Scalars['Int']['input'];
  target: ModelTargetInput;
};

export type PageInfo = {
  __typename?: 'PageInfo';
  endCursor?: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
};

export type Query = {
  __typename?: 'Query';
  endpoint?: Maybe<InferenceEndpoint>;
  endpoints: EndpointConnection;
  recentTraces: Array<TraceEvent>;
};


export type QueryEndpointArgs = {
  target: ModelTargetInput;
};


export type QueryEndpointsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryRecentTracesArgs = {
  endpointId: Scalars['ID']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
};

export type Subscription = {
  __typename?: 'Subscription';
  traceStream: TraceEvent;
};


export type SubscriptionTraceStreamArgs = {
  endpointId: Scalars['ID']['input'];
};

export type TraceEvent = {
  __typename?: 'TraceEvent';
  id: Scalars['ID']['output'];
  latencyMs: Scalars['Int']['output'];
  recordedAt: Scalars['DateTime']['output'];
  tokenCount: Scalars['Int']['output'];
};

export type ComputeResourceKeySpecifier = ('id' | 'region' | ComputeResourceKeySpecifier)[];
export type ComputeResourceFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	region?: FieldPolicy<any> | FieldReadFunction<any>
};
export type EndpointConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | 'totalCount' | EndpointConnectionKeySpecifier)[];
export type EndpointConnectionFieldPolicy = {
	edges?: FieldPolicy<any> | FieldReadFunction<any>,
	nodes?: FieldPolicy<any> | FieldReadFunction<any>,
	pageInfo?: FieldPolicy<any> | FieldReadFunction<any>,
	totalCount?: FieldPolicy<any> | FieldReadFunction<any>
};
export type EndpointEdgeKeySpecifier = ('cursor' | 'node' | EndpointEdgeKeySpecifier)[];
export type EndpointEdgeFieldPolicy = {
	cursor?: FieldPolicy<any> | FieldReadFunction<any>,
	node?: FieldPolicy<any> | FieldReadFunction<any>
};
export type InferenceEndpointKeySpecifier = ('config' | 'id' | 'modelName' | 'region' | 'state' | 'tokensProcessed' | 'updatedAt' | InferenceEndpointKeySpecifier)[];
export type InferenceEndpointFieldPolicy = {
	config?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	modelName?: FieldPolicy<any> | FieldReadFunction<any>,
	region?: FieldPolicy<any> | FieldReadFunction<any>,
	state?: FieldPolicy<any> | FieldReadFunction<any>,
	tokensProcessed?: FieldPolicy<any> | FieldReadFunction<any>,
	updatedAt?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MutationKeySpecifier = ('scaleEndpoint' | MutationKeySpecifier)[];
export type MutationFieldPolicy = {
	scaleEndpoint?: FieldPolicy<any> | FieldReadFunction<any>
};
export type PageInfoKeySpecifier = ('endCursor' | 'hasNextPage' | PageInfoKeySpecifier)[];
export type PageInfoFieldPolicy = {
	endCursor?: FieldPolicy<any> | FieldReadFunction<any>,
	hasNextPage?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('endpoint' | 'endpoints' | 'recentTraces' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	endpoint?: FieldPolicy<any> | FieldReadFunction<any>,
	endpoints?: FieldPolicy<any> | FieldReadFunction<any>,
	recentTraces?: FieldPolicy<any> | FieldReadFunction<any>
};
export type SubscriptionKeySpecifier = ('traceStream' | SubscriptionKeySpecifier)[];
export type SubscriptionFieldPolicy = {
	traceStream?: FieldPolicy<any> | FieldReadFunction<any>
};
export type TraceEventKeySpecifier = ('id' | 'latencyMs' | 'recordedAt' | 'tokenCount' | TraceEventKeySpecifier)[];
export type TraceEventFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	latencyMs?: FieldPolicy<any> | FieldReadFunction<any>,
	recordedAt?: FieldPolicy<any> | FieldReadFunction<any>,
	tokenCount?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	ComputeResource?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | ComputeResourceKeySpecifier | (() => undefined | ComputeResourceKeySpecifier),
		fields?: ComputeResourceFieldPolicy,
	},
	EndpointConnection?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | EndpointConnectionKeySpecifier | (() => undefined | EndpointConnectionKeySpecifier),
		fields?: EndpointConnectionFieldPolicy,
	},
	EndpointEdge?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | EndpointEdgeKeySpecifier | (() => undefined | EndpointEdgeKeySpecifier),
		fields?: EndpointEdgeFieldPolicy,
	},
	InferenceEndpoint?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | InferenceEndpointKeySpecifier | (() => undefined | InferenceEndpointKeySpecifier),
		fields?: InferenceEndpointFieldPolicy,
	},
	Mutation?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | MutationKeySpecifier | (() => undefined | MutationKeySpecifier),
		fields?: MutationFieldPolicy,
	},
	PageInfo?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | PageInfoKeySpecifier | (() => undefined | PageInfoKeySpecifier),
		fields?: PageInfoFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	Subscription?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | SubscriptionKeySpecifier | (() => undefined | SubscriptionKeySpecifier),
		fields?: SubscriptionFieldPolicy,
	},
	TraceEvent?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | TraceEventKeySpecifier | (() => undefined | TraceEventKeySpecifier),
		fields?: TraceEventFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;