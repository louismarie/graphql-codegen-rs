import type { GraphQLResolveInfo, GraphQLScalarType, GraphQLScalarTypeConfig } from 'graphql';
import type { MeterEntity } from './models';
import type { GridContext, RateLimitedContext, AuthenticatedGridContext } from './context';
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
  Decimal: { input: string; output: string; }
};

export type GridAsset = {
  id: Scalars['ID']['output'];
  substationCode: Scalars['String']['output'];
};

export type MeterConnection = {
  __typename?: 'MeterConnection';
  edges: Array<MeterEdge>;
  nodes: Array<SmartMeter>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type MeterEdge = {
  __typename?: 'MeterEdge';
  cursor: Scalars['String']['output'];
  node: SmartMeter;
};

export type MeterReading = {
  __typename?: 'MeterReading';
  capturedAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  kwh: Scalars['Decimal']['output'];
  meterId: Scalars['ID']['output'];
};

export const MeterStatus = {
  Degraded: 'DEGRADED',
  Offline: 'OFFLINE',
  Online: 'ONLINE'
} as const;

export type MeterStatus = typeof MeterStatus[keyof typeof MeterStatus];
export type Mutation = {
  __typename?: 'Mutation';
  dispatchCurtailment: SmartMeter;
};


export type MutationDispatchCurtailmentArgs = {
  meterId: Scalars['ID']['input'];
  targetKw: Scalars['Decimal']['input'];
};

export type PageInfo = {
  __typename?: 'PageInfo';
  endCursor?: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
};

export type Query = {
  __typename?: 'Query';
  meter?: Maybe<SmartMeter>;
  meters: MeterConnection;
  readings: Array<MeterReading>;
};


export type QueryMeterArgs = {
  id: Scalars['ID']['input'];
};


export type QueryMetersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryReadingsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  meterId: Scalars['ID']['input'];
};

export type SmartMeter = GridAsset & {
  __typename?: 'SmartMeter';
  currentKw: Scalars['Decimal']['output'];
  id: Scalars['ID']['output'];
  lastReadingAt: Scalars['DateTime']['output'];
  serialNumber: Scalars['String']['output'];
  status: MeterStatus;
  substationCode: Scalars['String']['output'];
};

export type Subscription = {
  __typename?: 'Subscription';
  liveMeterReading: MeterReading;
};


export type SubscriptionLiveMeterReadingArgs = {
  meterId: Scalars['ID']['input'];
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
  GridAsset: ( MeterEntity );
}>;

/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = ResolversObject<{
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  DateTime: ResolverTypeWrapper<Scalars['DateTime']['output']>;
  Decimal: ResolverTypeWrapper<Scalars['Decimal']['output']>;
  GridAsset: ResolverTypeWrapper<ResolversInterfaceTypes<ResolversTypes>['GridAsset']>;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  MeterConnection: ResolverTypeWrapper<Omit<MeterConnection, 'edges' | 'nodes'> & { edges: Array<ResolversTypes['MeterEdge']>, nodes: Array<ResolversTypes['SmartMeter']> }>;
  MeterEdge: ResolverTypeWrapper<Omit<MeterEdge, 'node'> & { node: ResolversTypes['SmartMeter'] }>;
  MeterReading: ResolverTypeWrapper<MeterReading>;
  MeterStatus: MeterStatus;
  Mutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  PageInfo: ResolverTypeWrapper<PageInfo>;
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  SmartMeter: ResolverTypeWrapper<MeterEntity>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  Subscription: ResolverTypeWrapper<Record<PropertyKey, never>>;
}>;

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = ResolversObject<{
  Boolean: Scalars['Boolean']['output'];
  DateTime: Scalars['DateTime']['output'];
  Decimal: Scalars['Decimal']['output'];
  GridAsset: ResolversInterfaceTypes<ResolversParentTypes>['GridAsset'];
  ID: Scalars['ID']['output'];
  Int: Scalars['Int']['output'];
  MeterConnection: Omit<MeterConnection, 'edges' | 'nodes'> & { edges: Array<ResolversParentTypes['MeterEdge']>, nodes: Array<ResolversParentTypes['SmartMeter']> };
  MeterEdge: Omit<MeterEdge, 'node'> & { node: ResolversParentTypes['SmartMeter'] };
  MeterReading: MeterReading;
  Mutation: Record<PropertyKey, never>;
  PageInfo: PageInfo;
  Query: Record<PropertyKey, never>;
  SmartMeter: MeterEntity;
  String: Scalars['String']['output'];
  Subscription: Record<PropertyKey, never>;
}>;

export type AuthDirectiveArgs = {
  requires: Scalars['String']['input'];
};

export type AuthDirectiveResolver<Result, Parent, ContextType = GridContext, Args = AuthDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type CostDirectiveArgs = {
  weight: Scalars['String']['input'];
};

export type CostDirectiveResolver<Result, Parent, ContextType = GridContext, Args = CostDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type ListSizeDirectiveArgs = {
  assumedSize?: Maybe<Scalars['Int']['input']>;
  requireOneSlicingArgument?: Maybe<Scalars['Boolean']['input']>;
  sizedFields?: Maybe<Array<Scalars['String']['input']>>;
  slicingArgumentDefaultValue?: Maybe<Scalars['Int']['input']>;
  slicingArguments?: Maybe<Array<Scalars['String']['input']>>;
};

export type ListSizeDirectiveResolver<Result, Parent, ContextType = GridContext, Args = ListSizeDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type RateLimitDirectiveArgs = {
  max: Scalars['Int']['input'];
  windowSeconds: Scalars['Int']['input'];
};

export type RateLimitDirectiveResolver<Result, Parent, ContextType = GridContext, Args = RateLimitDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export interface DateTimeScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['DateTime'], any> {
  name: 'DateTime';
}

export interface DecimalScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['Decimal'], any> {
  name: 'Decimal';
}

export type GridAssetResolvers<ContextType = GridContext, ParentType extends ResolversParentTypes['GridAsset'] = ResolversParentTypes['GridAsset']> = ResolversObject<{
  __resolveType?: TypeResolveFn<'SmartMeter', ParentType, ContextType>;
}>;

export type MeterConnectionResolvers<ContextType = GridContext, ParentType extends ResolversParentTypes['MeterConnection'] = ResolversParentTypes['MeterConnection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['MeterEdge']>, ParentType, ContextType>;
  nodes?: Resolver<Array<ResolversTypes['SmartMeter']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type MeterEdgeResolvers<ContextType = GridContext, ParentType extends ResolversParentTypes['MeterEdge'] = ResolversParentTypes['MeterEdge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['SmartMeter'], ParentType, ContextType>;
}>;

export type MeterReadingResolvers<ContextType = GridContext, ParentType extends ResolversParentTypes['MeterReading'] = ResolversParentTypes['MeterReading']> = ResolversObject<{
  capturedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  kwh?: Resolver<ResolversTypes['Decimal'], ParentType, ContextType>;
  meterId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
}>;

export type MutationResolvers<ContextType = GridContext, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = ResolversObject<{
  dispatchCurtailment?: Resolver<ResolversTypes['SmartMeter'], ParentType, AuthenticatedGridContext<ContextType>, RequireFields<MutationDispatchCurtailmentArgs, 'meterId' | 'targetKw'>>;
}>;

export type PageInfoResolvers<ContextType = GridContext, ParentType extends ResolversParentTypes['PageInfo'] = ResolversParentTypes['PageInfo']> = ResolversObject<{
  endCursor?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  hasNextPage?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
}>;

export type QueryResolvers<ContextType = GridContext, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = ResolversObject<{
  meter?: Resolver<Maybe<ResolversTypes['SmartMeter']>, ParentType, AuthenticatedGridContext<ContextType>, RequireFields<QueryMeterArgs, 'id'>>;
  meters?: Resolver<ResolversTypes['MeterConnection'], ParentType, ContextType, Partial<QueryMetersArgs>>;
  readings?: Resolver<Array<ResolversTypes['MeterReading']>, ParentType, RateLimitedContext, RequireFields<QueryReadingsArgs, 'limit' | 'meterId'>>;
}>;

export type SmartMeterResolvers<ContextType = GridContext, ParentType extends ResolversParentTypes['SmartMeter'] = ResolversParentTypes['SmartMeter']> = ResolversObject<{
  currentKw?: Resolver<ResolversTypes['Decimal'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  lastReadingAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  serialNumber?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['MeterStatus'], ParentType, ContextType>;
  substationCode?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SubscriptionResolvers<ContextType = GridContext, ParentType extends ResolversParentTypes['Subscription'] = ResolversParentTypes['Subscription']> = ResolversObject<{
  liveMeterReading?: SubscriptionResolver<ResolversTypes['MeterReading'], "liveMeterReading", ParentType, ContextType, RequireFields<SubscriptionLiveMeterReadingArgs, 'meterId'>>;
}>;

export type Resolvers<ContextType = GridContext> = ResolversObject<{
  DateTime?: GraphQLScalarType;
  Decimal?: GraphQLScalarType;
  GridAsset?: GridAssetResolvers<ContextType>;
  MeterConnection?: MeterConnectionResolvers<ContextType>;
  MeterEdge?: MeterEdgeResolvers<ContextType>;
  MeterReading?: MeterReadingResolvers<ContextType>;
  Mutation?: MutationResolvers<ContextType>;
  PageInfo?: PageInfoResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  SmartMeter?: SmartMeterResolvers<ContextType>;
  Subscription?: SubscriptionResolvers<ContextType>;
}>;

export type DirectiveResolvers<ContextType = GridContext> = ResolversObject<{
  auth?: AuthDirectiveResolver<any, any, ContextType>;
  cost?: CostDirectiveResolver<any, any, ContextType>;
  listSize?: ListSizeDirectiveResolver<any, any, ContextType>;
  rateLimit?: RateLimitDirectiveResolver<any, any, ContextType>;
}>;
