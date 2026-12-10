import type { GraphQLResolveInfo, GraphQLScalarType, GraphQLScalarTypeConfig } from 'graphql';
import type { EndpointRow } from './models';
import type { MlContext } from './context';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;
export type RequireFields<T, K extends keyof T> = Omit<T, K> & { [P in K]-?: NonNullable<T[P]> };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  BigInt: { input: string | number; output: bigint; }
  DateTime: { input: string; output: Date; }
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




/** Mapping of interface types */
export type ResolversInterfaceTypes<_RefType extends Record<string, unknown>> = ResolversObject<{
  ComputeResource: ( EndpointRow );
}>;

/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = ResolversObject<{
  BigInt: ResolverTypeWrapper<Scalars['BigInt']['output']>;
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  ComputeResource: ResolverTypeWrapper<ResolversInterfaceTypes<ResolversTypes>['ComputeResource']>;
  DateTime: ResolverTypeWrapper<Scalars['DateTime']['output']>;
  DeploymentState: DeploymentState;
  EndpointConnection: ResolverTypeWrapper<Omit<EndpointConnection, 'edges' | 'nodes'> & { edges: Array<ResolversTypes['EndpointEdge']>, nodes: Array<ResolversTypes['InferenceEndpoint']> }>;
  EndpointEdge: ResolverTypeWrapper<Omit<EndpointEdge, 'node'> & { node: ResolversTypes['InferenceEndpoint'] }>;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  InferenceEndpoint: ResolverTypeWrapper<EndpointRow>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  JSON: ResolverTypeWrapper<Scalars['JSON']['output']>;
  ModelTargetInput: ModelTargetInput;
  Mutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  PageInfo: ResolverTypeWrapper<PageInfo>;
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  Subscription: ResolverTypeWrapper<Record<PropertyKey, never>>;
  TraceEvent: ResolverTypeWrapper<TraceEvent>;
}>;

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = ResolversObject<{
  BigInt: Scalars['BigInt']['output'];
  Boolean: Scalars['Boolean']['output'];
  ComputeResource: ResolversInterfaceTypes<ResolversParentTypes>['ComputeResource'];
  DateTime: Scalars['DateTime']['output'];
  EndpointConnection: Omit<EndpointConnection, 'edges' | 'nodes'> & { edges: Array<ResolversParentTypes['EndpointEdge']>, nodes: Array<ResolversParentTypes['InferenceEndpoint']> };
  EndpointEdge: Omit<EndpointEdge, 'node'> & { node: ResolversParentTypes['InferenceEndpoint'] };
  ID: Scalars['ID']['output'];
  InferenceEndpoint: EndpointRow;
  Int: Scalars['Int']['output'];
  JSON: Scalars['JSON']['output'];
  ModelTargetInput: ModelTargetInput;
  Mutation: Record<PropertyKey, never>;
  PageInfo: PageInfo;
  Query: Record<PropertyKey, never>;
  String: Scalars['String']['output'];
  Subscription: Record<PropertyKey, never>;
  TraceEvent: TraceEvent;
}>;

export type CostDirectiveArgs = {
  weight: Scalars['String']['input'];
};

export type CostDirectiveResolver<Result, Parent, ContextType = MlContext, Args = CostDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type ListSizeDirectiveArgs = {
  assumedSize?: Maybe<Scalars['Int']['input']>;
  requireOneSlicingArgument?: Maybe<Scalars['Boolean']['input']>;
  sizedFields?: Maybe<Array<Scalars['String']['input']>>;
  slicingArgumentDefaultValue?: Maybe<Scalars['Int']['input']>;
  slicingArguments?: Maybe<Array<Scalars['String']['input']>>;
};

export type ListSizeDirectiveResolver<Result, Parent, ContextType = MlContext, Args = ListSizeDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export interface BigIntScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['BigInt'], any> {
  name: 'BigInt';
}

export type ComputeResourceResolvers<ContextType = MlContext, ParentType extends ResolversParentTypes['ComputeResource'] = ResolversParentTypes['ComputeResource']> = ResolversObject<{
  __resolveType: TypeResolveFn<'InferenceEndpoint', ParentType, ContextType>;
}>;

export interface DateTimeScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['DateTime'], any> {
  name: 'DateTime';
}

export type EndpointConnectionResolvers<ContextType = MlContext, ParentType extends ResolversParentTypes['EndpointConnection'] = ResolversParentTypes['EndpointConnection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['EndpointEdge']>, ParentType, ContextType>;
  nodes?: Resolver<Array<ResolversTypes['InferenceEndpoint']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type EndpointEdgeResolvers<ContextType = MlContext, ParentType extends ResolversParentTypes['EndpointEdge'] = ResolversParentTypes['EndpointEdge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['InferenceEndpoint'], ParentType, ContextType>;
}>;

export type InferenceEndpointResolvers<ContextType = MlContext, ParentType extends ResolversParentTypes['InferenceEndpoint'] = ResolversParentTypes['InferenceEndpoint']> = ResolversObject<{
  config?: Resolver<ResolversTypes['JSON'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  modelName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  region?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  state?: Resolver<ResolversTypes['DeploymentState'], ParentType, ContextType>;
  tokensProcessed?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export interface JsonScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['JSON'], any> {
  name: 'JSON';
}

export type MutationResolvers<ContextType = MlContext, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = ResolversObject<{
  scaleEndpoint?: Resolver<ResolversTypes['InferenceEndpoint'], ParentType, ContextType, RequireFields<MutationScaleEndpointArgs, 'minReplicas' | 'target'>>;
}>;

export type PageInfoResolvers<ContextType = MlContext, ParentType extends ResolversParentTypes['PageInfo'] = ResolversParentTypes['PageInfo']> = ResolversObject<{
  endCursor?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  hasNextPage?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
}>;

export type QueryResolvers<ContextType = MlContext, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = ResolversObject<{
  endpoint?: Resolver<Maybe<ResolversTypes['InferenceEndpoint']>, ParentType, ContextType, RequireFields<QueryEndpointArgs, 'target'>>;
  endpoints?: Resolver<ResolversTypes['EndpointConnection'], ParentType, ContextType, Partial<QueryEndpointsArgs>>;
  recentTraces?: Resolver<Array<ResolversTypes['TraceEvent']>, ParentType, ContextType, RequireFields<QueryRecentTracesArgs, 'endpointId' | 'limit'>>;
}>;

export type SubscriptionResolvers<ContextType = MlContext, ParentType extends ResolversParentTypes['Subscription'] = ResolversParentTypes['Subscription']> = ResolversObject<{
  traceStream?: SubscriptionResolver<ResolversTypes['TraceEvent'], "traceStream", ParentType, ContextType, RequireFields<SubscriptionTraceStreamArgs, 'endpointId'>>;
}>;

export type TraceEventResolvers<ContextType = MlContext, ParentType extends ResolversParentTypes['TraceEvent'] = ResolversParentTypes['TraceEvent']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  latencyMs?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  recordedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  tokenCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type Resolvers<ContextType = MlContext> = ResolversObject<{
  BigInt?: GraphQLScalarType;
  ComputeResource?: ComputeResourceResolvers<ContextType>;
  DateTime?: GraphQLScalarType;
  EndpointConnection?: EndpointConnectionResolvers<ContextType>;
  EndpointEdge?: EndpointEdgeResolvers<ContextType>;
  InferenceEndpoint?: InferenceEndpointResolvers<ContextType>;
  JSON?: GraphQLScalarType;
  Mutation?: MutationResolvers<ContextType>;
  PageInfo?: PageInfoResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  Subscription?: SubscriptionResolvers<ContextType>;
  TraceEvent?: TraceEventResolvers<ContextType>;
}>;

export type DirectiveResolvers<ContextType = MlContext> = ResolversObject<{
  cost?: CostDirectiveResolver<any, any, ContextType>;
  listSize?: ListSizeDirectiveResolver<any, any, ContextType>;
}>;
