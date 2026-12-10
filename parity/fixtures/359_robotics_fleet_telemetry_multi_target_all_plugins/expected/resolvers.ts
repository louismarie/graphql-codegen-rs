import type { GraphQLResolveInfo, GraphQLScalarType, GraphQLScalarTypeConfig } from 'graphql';
import type { BotModel } from './models';
import type { RoboticsCtx } from './context';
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
  Float64: { input: number; output: number; }
};

export type AutonomousBot = RobotUnit & {
  __typename?: 'AutonomousBot';
  batteryPct: Scalars['Float64']['output'];
  callsign: Scalars['String']['output'];
  frames: Array<TelemetryFrame>;
  id: Scalars['ID']['output'];
  role: FleetRole;
};


export type AutonomousBotFramesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
};

export type BotConnection = {
  __typename?: 'BotConnection';
  edges: Array<BotEdge>;
  nodes: Array<AutonomousBot>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type BotEdge = {
  __typename?: 'BotEdge';
  cursor: Scalars['String']['output'];
  node: AutonomousBot;
};

export enum FleetRole {
  Carrier = 'CARRIER',
  Inspector = 'INSPECTOR',
  Picker = 'PICKER'
}

export type MissionTargetInput =
  { dockStationId: Scalars['ID']['input']; waypointCode?: never; }
  |  { dockStationId?: never; waypointCode: Scalars['String']['input']; };

export type Mutation = {
  __typename?: 'Mutation';
  assignMission: AutonomousBot;
};


export type MutationAssignMissionArgs = {
  botId: Scalars['ID']['input'];
  target: MissionTargetInput;
};

export type PageInfo = {
  __typename?: 'PageInfo';
  endCursor?: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
};

export type Query = {
  __typename?: 'Query';
  bot?: Maybe<AutonomousBot>;
  fleet: BotConnection;
};


export type QueryBotArgs = {
  id: Scalars['ID']['input'];
};


export type QueryFleetArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type RobotUnit = {
  callsign: Scalars['String']['output'];
  id: Scalars['ID']['output'];
};

export type Subscription = {
  __typename?: 'Subscription';
  botTelemetry: TelemetryFrame;
};


export type SubscriptionBotTelemetryArgs = {
  botId: Scalars['ID']['input'];
};

export type TelemetryFrame = {
  __typename?: 'TelemetryFrame';
  batteryPct: Scalars['Float64']['output'];
  id: Scalars['ID']['output'];
  recordedAt: Scalars['DateTime']['output'];
  speedMps: Scalars['Float64']['output'];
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
  RobotUnit: ( BotModel );
}>;

/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = ResolversObject<{
  AutonomousBot: ResolverTypeWrapper<BotModel>;
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  BotConnection: ResolverTypeWrapper<Omit<BotConnection, 'edges' | 'nodes'> & { edges: Array<ResolversTypes['BotEdge']>, nodes: Array<ResolversTypes['AutonomousBot']> }>;
  BotEdge: ResolverTypeWrapper<Omit<BotEdge, 'node'> & { node: ResolversTypes['AutonomousBot'] }>;
  DateTime: ResolverTypeWrapper<Scalars['DateTime']['output']>;
  FleetRole: FleetRole;
  Float64: ResolverTypeWrapper<Scalars['Float64']['output']>;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  MissionTargetInput: MissionTargetInput;
  Mutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  PageInfo: ResolverTypeWrapper<PageInfo>;
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  RobotUnit: ResolverTypeWrapper<ResolversInterfaceTypes<ResolversTypes>['RobotUnit']>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  Subscription: ResolverTypeWrapper<Record<PropertyKey, never>>;
  TelemetryFrame: ResolverTypeWrapper<TelemetryFrame>;
}>;

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = ResolversObject<{
  AutonomousBot: BotModel;
  Boolean: Scalars['Boolean']['output'];
  BotConnection: Omit<BotConnection, 'edges' | 'nodes'> & { edges: Array<ResolversParentTypes['BotEdge']>, nodes: Array<ResolversParentTypes['AutonomousBot']> };
  BotEdge: Omit<BotEdge, 'node'> & { node: ResolversParentTypes['AutonomousBot'] };
  DateTime: Scalars['DateTime']['output'];
  Float64: Scalars['Float64']['output'];
  ID: Scalars['ID']['output'];
  Int: Scalars['Int']['output'];
  MissionTargetInput: MissionTargetInput;
  Mutation: Record<PropertyKey, never>;
  PageInfo: PageInfo;
  Query: Record<PropertyKey, never>;
  RobotUnit: ResolversInterfaceTypes<ResolversParentTypes>['RobotUnit'];
  String: Scalars['String']['output'];
  Subscription: Record<PropertyKey, never>;
  TelemetryFrame: TelemetryFrame;
}>;

export type CostDirectiveArgs = {
  weight: Scalars['String']['input'];
};

export type CostDirectiveResolver<Result, Parent, ContextType = RoboticsCtx, Args = CostDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type ListSizeDirectiveArgs = {
  assumedSize?: Maybe<Scalars['Int']['input']>;
  requireOneSlicingArgument?: Maybe<Scalars['Boolean']['input']>;
  sizedFields?: Maybe<Array<Scalars['String']['input']>>;
  slicingArgumentDefaultValue?: Maybe<Scalars['Int']['input']>;
  slicingArguments?: Maybe<Array<Scalars['String']['input']>>;
};

export type ListSizeDirectiveResolver<Result, Parent, ContextType = RoboticsCtx, Args = ListSizeDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type AutonomousBotResolvers<ContextType = RoboticsCtx, ParentType extends ResolversParentTypes['AutonomousBot'] = ResolversParentTypes['AutonomousBot']> = ResolversObject<{
  batteryPct?: Resolver<ResolversTypes['Float64'], ParentType, ContextType>;
  callsign?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  frames?: Resolver<Array<ResolversTypes['TelemetryFrame']>, ParentType, ContextType, RequireFields<AutonomousBotFramesArgs, 'limit'>>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  role?: Resolver<ResolversTypes['FleetRole'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type BotConnectionResolvers<ContextType = RoboticsCtx, ParentType extends ResolversParentTypes['BotConnection'] = ResolversParentTypes['BotConnection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['BotEdge']>, ParentType, ContextType>;
  nodes?: Resolver<Array<ResolversTypes['AutonomousBot']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type BotEdgeResolvers<ContextType = RoboticsCtx, ParentType extends ResolversParentTypes['BotEdge'] = ResolversParentTypes['BotEdge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['AutonomousBot'], ParentType, ContextType>;
}>;

export interface DateTimeScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['DateTime'], any> {
  name: 'DateTime';
}

export interface Float64ScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['Float64'], any> {
  name: 'Float64';
}

export type MutationResolvers<ContextType = RoboticsCtx, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = ResolversObject<{
  assignMission?: Resolver<ResolversTypes['AutonomousBot'], ParentType, ContextType, RequireFields<MutationAssignMissionArgs, 'botId' | 'target'>>;
}>;

export type PageInfoResolvers<ContextType = RoboticsCtx, ParentType extends ResolversParentTypes['PageInfo'] = ResolversParentTypes['PageInfo']> = ResolversObject<{
  endCursor?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  hasNextPage?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
}>;

export type QueryResolvers<ContextType = RoboticsCtx, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = ResolversObject<{
  bot?: Resolver<Maybe<ResolversTypes['AutonomousBot']>, ParentType, ContextType, RequireFields<QueryBotArgs, 'id'>>;
  fleet?: Resolver<ResolversTypes['BotConnection'], ParentType, ContextType, Partial<QueryFleetArgs>>;
}>;

export type RobotUnitResolvers<ContextType = RoboticsCtx, ParentType extends ResolversParentTypes['RobotUnit'] = ResolversParentTypes['RobotUnit']> = ResolversObject<{
  __resolveType: TypeResolveFn<'AutonomousBot', ParentType, ContextType>;
}>;

export type SubscriptionResolvers<ContextType = RoboticsCtx, ParentType extends ResolversParentTypes['Subscription'] = ResolversParentTypes['Subscription']> = ResolversObject<{
  botTelemetry?: SubscriptionResolver<ResolversTypes['TelemetryFrame'], "botTelemetry", ParentType, ContextType, RequireFields<SubscriptionBotTelemetryArgs, 'botId'>>;
}>;

export type TelemetryFrameResolvers<ContextType = RoboticsCtx, ParentType extends ResolversParentTypes['TelemetryFrame'] = ResolversParentTypes['TelemetryFrame']> = ResolversObject<{
  batteryPct?: Resolver<ResolversTypes['Float64'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  recordedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  speedMps?: Resolver<ResolversTypes['Float64'], ParentType, ContextType>;
}>;

export type Resolvers<ContextType = RoboticsCtx> = ResolversObject<{
  AutonomousBot?: AutonomousBotResolvers<ContextType>;
  BotConnection?: BotConnectionResolvers<ContextType>;
  BotEdge?: BotEdgeResolvers<ContextType>;
  DateTime?: GraphQLScalarType;
  Float64?: GraphQLScalarType;
  Mutation?: MutationResolvers<ContextType>;
  PageInfo?: PageInfoResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  RobotUnit?: RobotUnitResolvers<ContextType>;
  Subscription?: SubscriptionResolvers<ContextType>;
  TelemetryFrame?: TelemetryFrameResolvers<ContextType>;
}>;

export type DirectiveResolvers<ContextType = RoboticsCtx> = ResolversObject<{
  cost?: CostDirectiveResolver<any, any, ContextType>;
  listSize?: ListSizeDirectiveResolver<any, any, ContextType>;
}>;
