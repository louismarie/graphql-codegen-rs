import type { GraphQLResolveInfo, GraphQLScalarType, GraphQLScalarTypeConfig } from 'graphql';
import type { ClusterEntity } from './models';
import type { GrandP16Ctx } from './context';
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
  DateTime: { input: string; output: Date; }
  Money: { input: number; output: number; }
};

export type ClusterConnection = {
  __typename?: 'ClusterConnection';
  edges: Array<ClusterEdge>;
  nodes: Array<ServiceCluster>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type ClusterEdge = {
  __typename?: 'ClusterEdge';
  cursor: Scalars['String']['output'];
  node: ServiceCluster;
};

export type CostMetric = {
  __typename?: 'CostMetric';
  id: Scalars['ID']['output'];
  measuredAt: Scalars['DateTime']['output'];
  operationName: Scalars['String']['output'];
  staticCost: Scalars['Int']['output'];
};

export enum EnvironmentTier {
  Dev = 'DEV',
  /** @deprecated Use STAGING */
  LegacyQa = 'LEGACY_QA',
  Production = 'PRODUCTION',
  Staging = 'STAGING'
}

export type IncidentNotice = {
  __typename?: 'IncidentNotice';
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  summary: Scalars['String']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  updateClusterQuota: ServiceCluster;
};


export type MutationUpdateClusterQuotaArgs = {
  allocation: QuotaAllocationInput;
  clusterId: Scalars['ID']['input'];
};

export type PageInfo = {
  __typename?: 'PageInfo';
  endCursor?: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
};

export type PlatformFeedItem = IncidentNotice | ServiceCluster;

export type PlatformNode = {
  id: Scalars['ID']['output'];
};

export type Query = {
  __typename?: 'Query';
  cluster?: Maybe<ServiceCluster>;
  clusters: ClusterConnection;
  platformFeed: Array<PlatformFeedItem>;
};


export type QueryClusterArgs = {
  id: Scalars['ID']['input'];
};


export type QueryClustersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPlatformFeedArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
};

export type QuotaAllocationInput =
  { fixedCostBudget: Scalars['Int']['input']; unlimitedEnterpriseTier?: never; }
  |  { fixedCostBudget?: never; unlimitedEnterpriseTier: Scalars['Boolean']['input']; };

export type ServiceCluster = PlatformNode & {
  __typename?: 'ServiceCluster';
  id: Scalars['ID']['output'];
  /** @deprecated Use region */
  legacyRegionCode?: Maybe<Scalars['String']['output']>;
  metrics: Array<CostMetric>;
  monthlyCost: Scalars['Money']['output'];
  name: Scalars['String']['output'];
  region: Scalars['String']['output'];
  tier: EnvironmentTier;
};


export type ServiceClusterMetricsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
};

export type Subscription = {
  __typename?: 'Subscription';
  clusterCostEvents: CostMetric;
};


export type SubscriptionClusterCostEventsArgs = {
  clusterId: Scalars['ID']['input'];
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
  PlatformFeedItem:
    | ( IncidentNotice )
    | ( ClusterEntity )
  ;
}>;

/** Mapping of interface types */
export type ResolversInterfaceTypes<_RefType extends Record<string, unknown>> = ResolversObject<{
  PlatformNode: ( ClusterEntity );
}>;

/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = ResolversObject<{
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  ClusterConnection: ResolverTypeWrapper<Omit<ClusterConnection, 'edges' | 'nodes'> & { edges: Array<ResolversTypes['ClusterEdge']>, nodes: Array<ResolversTypes['ServiceCluster']> }>;
  ClusterEdge: ResolverTypeWrapper<Omit<ClusterEdge, 'node'> & { node: ResolversTypes['ServiceCluster'] }>;
  CostMetric: ResolverTypeWrapper<CostMetric>;
  DateTime: ResolverTypeWrapper<Scalars['DateTime']['output']>;
  EnvironmentTier: EnvironmentTier;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  IncidentNotice: ResolverTypeWrapper<IncidentNotice>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  Money: ResolverTypeWrapper<Scalars['Money']['output']>;
  Mutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  PageInfo: ResolverTypeWrapper<PageInfo>;
  PlatformFeedItem: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['PlatformFeedItem']>;
  PlatformNode: ResolverTypeWrapper<ResolversInterfaceTypes<ResolversTypes>['PlatformNode']>;
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  QuotaAllocationInput: QuotaAllocationInput;
  ServiceCluster: ResolverTypeWrapper<ClusterEntity>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  Subscription: ResolverTypeWrapper<Record<PropertyKey, never>>;
}>;

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = ResolversObject<{
  Boolean: Scalars['Boolean']['output'];
  ClusterConnection: Omit<ClusterConnection, 'edges' | 'nodes'> & { edges: Array<ResolversParentTypes['ClusterEdge']>, nodes: Array<ResolversParentTypes['ServiceCluster']> };
  ClusterEdge: Omit<ClusterEdge, 'node'> & { node: ResolversParentTypes['ServiceCluster'] };
  CostMetric: CostMetric;
  DateTime: Scalars['DateTime']['output'];
  ID: Scalars['ID']['output'];
  IncidentNotice: IncidentNotice;
  Int: Scalars['Int']['output'];
  Money: Scalars['Money']['output'];
  Mutation: Record<PropertyKey, never>;
  PageInfo: PageInfo;
  PlatformFeedItem: ResolversUnionTypes<ResolversParentTypes>['PlatformFeedItem'];
  PlatformNode: ResolversInterfaceTypes<ResolversParentTypes>['PlatformNode'];
  Query: Record<PropertyKey, never>;
  QuotaAllocationInput: QuotaAllocationInput;
  ServiceCluster: ClusterEntity;
  String: Scalars['String']['output'];
  Subscription: Record<PropertyKey, never>;
}>;

export type CostDirectiveArgs = {
  weight: Scalars['String']['input'];
};

export type CostDirectiveResolver<Result, Parent, ContextType = GrandP16Ctx, Args = CostDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type ListSizeDirectiveArgs = {
  assumedSize?: Maybe<Scalars['Int']['input']>;
  requireOneSlicingArgument?: Maybe<Scalars['Boolean']['input']>;
  sizedFields?: Maybe<Array<Scalars['String']['input']>>;
  slicingArgumentDefaultValue?: Maybe<Scalars['Int']['input']>;
  slicingArguments?: Maybe<Array<Scalars['String']['input']>>;
};

export type ListSizeDirectiveResolver<Result, Parent, ContextType = GrandP16Ctx, Args = ListSizeDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type ClusterConnectionResolvers<ContextType = GrandP16Ctx, ParentType extends ResolversParentTypes['ClusterConnection'] = ResolversParentTypes['ClusterConnection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['ClusterEdge']>, ParentType, ContextType>;
  nodes?: Resolver<Array<ResolversTypes['ServiceCluster']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type ClusterEdgeResolvers<ContextType = GrandP16Ctx, ParentType extends ResolversParentTypes['ClusterEdge'] = ResolversParentTypes['ClusterEdge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['ServiceCluster'], ParentType, ContextType>;
}>;

export type CostMetricResolvers<ContextType = GrandP16Ctx, ParentType extends ResolversParentTypes['CostMetric'] = ResolversParentTypes['CostMetric']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  measuredAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  operationName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  staticCost?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export interface DateTimeScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['DateTime'], any> {
  name: 'DateTime';
}

export type IncidentNoticeResolvers<ContextType = GrandP16Ctx, ParentType extends ResolversParentTypes['IncidentNotice'] = ResolversParentTypes['IncidentNotice']> = ResolversObject<{
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  summary?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export interface MoneyScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['Money'], any> {
  name: 'Money';
}

export type MutationResolvers<ContextType = GrandP16Ctx, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = ResolversObject<{
  updateClusterQuota?: Resolver<ResolversTypes['ServiceCluster'], ParentType, ContextType, RequireFields<MutationUpdateClusterQuotaArgs, 'allocation' | 'clusterId'>>;
}>;

export type PageInfoResolvers<ContextType = GrandP16Ctx, ParentType extends ResolversParentTypes['PageInfo'] = ResolversParentTypes['PageInfo']> = ResolversObject<{
  endCursor?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  hasNextPage?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
}>;

export type PlatformFeedItemResolvers<ContextType = GrandP16Ctx, ParentType extends ResolversParentTypes['PlatformFeedItem'] = ResolversParentTypes['PlatformFeedItem']> = ResolversObject<{
  __resolveType: TypeResolveFn<'IncidentNotice' | 'ServiceCluster', ParentType, ContextType>;
}>;

export type PlatformNodeResolvers<ContextType = GrandP16Ctx, ParentType extends ResolversParentTypes['PlatformNode'] = ResolversParentTypes['PlatformNode']> = ResolversObject<{
  __resolveType: TypeResolveFn<'ServiceCluster', ParentType, ContextType>;
}>;

export type QueryResolvers<ContextType = GrandP16Ctx, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = ResolversObject<{
  cluster?: Resolver<Maybe<ResolversTypes['ServiceCluster']>, ParentType, ContextType, RequireFields<QueryClusterArgs, 'id'>>;
  clusters?: Resolver<ResolversTypes['ClusterConnection'], ParentType, ContextType, Partial<QueryClustersArgs>>;
  platformFeed?: Resolver<Array<ResolversTypes['PlatformFeedItem']>, ParentType, ContextType, RequireFields<QueryPlatformFeedArgs, 'limit'>>;
}>;

export type ServiceClusterResolvers<ContextType = GrandP16Ctx, ParentType extends ResolversParentTypes['ServiceCluster'] = ResolversParentTypes['ServiceCluster']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  legacyRegionCode?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  metrics?: Resolver<Array<ResolversTypes['CostMetric']>, ParentType, ContextType, RequireFields<ServiceClusterMetricsArgs, 'limit'>>;
  monthlyCost?: Resolver<ResolversTypes['Money'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  region?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  tier?: Resolver<ResolversTypes['EnvironmentTier'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SubscriptionResolvers<ContextType = GrandP16Ctx, ParentType extends ResolversParentTypes['Subscription'] = ResolversParentTypes['Subscription']> = ResolversObject<{
  clusterCostEvents?: SubscriptionResolver<ResolversTypes['CostMetric'], "clusterCostEvents", ParentType, ContextType, RequireFields<SubscriptionClusterCostEventsArgs, 'clusterId'>>;
}>;

export type Resolvers<ContextType = GrandP16Ctx> = ResolversObject<{
  ClusterConnection?: ClusterConnectionResolvers<ContextType>;
  ClusterEdge?: ClusterEdgeResolvers<ContextType>;
  CostMetric?: CostMetricResolvers<ContextType>;
  DateTime?: GraphQLScalarType;
  IncidentNotice?: IncidentNoticeResolvers<ContextType>;
  Money?: GraphQLScalarType;
  Mutation?: MutationResolvers<ContextType>;
  PageInfo?: PageInfoResolvers<ContextType>;
  PlatformFeedItem?: PlatformFeedItemResolvers<ContextType>;
  PlatformNode?: PlatformNodeResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  ServiceCluster?: ServiceClusterResolvers<ContextType>;
  Subscription?: SubscriptionResolvers<ContextType>;
}>;

export type DirectiveResolvers<ContextType = GrandP16Ctx> = ResolversObject<{
  cost?: CostDirectiveResolver<any, any, ContextType>;
  listSize?: ListSizeDirectiveResolver<any, any, ContextType>;
}>;
