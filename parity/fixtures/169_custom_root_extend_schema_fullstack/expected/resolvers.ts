import { GraphQLResolveInfo } from 'graphql';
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
};

export type AlertEvent = Event & {
  __typename: 'AlertEvent';
  createdAt: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  severity: Scalars['String']['output'];
};

export type Event = {
  createdAt: Scalars['String']['output'];
  id: Scalars['ID']['output'];
};

export type MetricEvent = Event & {
  __typename: 'MetricEvent';
  createdAt: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  value: Scalars['Float']['output'];
};

export type RootMutation = {
  __typename: 'RootMutation';
  recordMetric: MetricEvent;
};


export type RootMutationRecordMetricArgs = {
  value: Scalars['Float']['input'];
};

export type RootQuery = {
  __typename: 'RootQuery';
  latestEvents: Array<Event>;
};


export type RootQueryLatestEventsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
};

export type RootSubscription = {
  __typename: 'RootSubscription';
  eventStream: Event;
};


export type RootSubscriptionEventStreamArgs = {
  channel: Scalars['String']['input'];
};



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
export type ResolversInterfaceTypes<_RefType extends Record<string, unknown>> = {
  Event:
    | ( AlertEvent )
    | ( MetricEvent )
  ;
};

/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = {
  AlertEvent: ResolverTypeWrapper<AlertEvent>;
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  Event: ResolverTypeWrapper<ResolversInterfaceTypes<ResolversTypes>['Event']>;
  Float: ResolverTypeWrapper<Scalars['Float']['output']>;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  MetricEvent: ResolverTypeWrapper<MetricEvent>;
  RootMutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  RootQuery: ResolverTypeWrapper<Record<PropertyKey, never>>;
  RootSubscription: ResolverTypeWrapper<Record<PropertyKey, never>>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
};

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = {
  AlertEvent: AlertEvent;
  Boolean: Scalars['Boolean']['output'];
  Event: ResolversInterfaceTypes<ResolversParentTypes>['Event'];
  Float: Scalars['Float']['output'];
  ID: Scalars['ID']['output'];
  Int: Scalars['Int']['output'];
  MetricEvent: MetricEvent;
  RootMutation: Record<PropertyKey, never>;
  RootQuery: Record<PropertyKey, never>;
  RootSubscription: Record<PropertyKey, never>;
  String: Scalars['String']['output'];
};

export type AlertEventResolvers<ContextType = any, ParentType extends ResolversParentTypes['AlertEvent'] = ResolversParentTypes['AlertEvent']> = {
  createdAt?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  severity?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type EventResolvers<ContextType = any, ParentType extends ResolversParentTypes['Event'] = ResolversParentTypes['Event']> = {
  __resolveType: TypeResolveFn<'AlertEvent' | 'MetricEvent', ParentType, ContextType>;
};

export type MetricEventResolvers<ContextType = any, ParentType extends ResolversParentTypes['MetricEvent'] = ResolversParentTypes['MetricEvent']> = {
  createdAt?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  value?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type RootMutationResolvers<ContextType = any, ParentType extends ResolversParentTypes['RootMutation'] = ResolversParentTypes['RootMutation']> = {
  recordMetric?: Resolver<ResolversTypes['MetricEvent'], ParentType, ContextType, RequireFields<RootMutationRecordMetricArgs, 'value'>>;
};

export type RootQueryResolvers<ContextType = any, ParentType extends ResolversParentTypes['RootQuery'] = ResolversParentTypes['RootQuery']> = {
  latestEvents?: Resolver<Array<ResolversTypes['Event']>, ParentType, ContextType, RequireFields<RootQueryLatestEventsArgs, 'limit'>>;
};

export type RootSubscriptionResolvers<ContextType = any, ParentType extends ResolversParentTypes['RootSubscription'] = ResolversParentTypes['RootSubscription']> = {
  eventStream?: SubscriptionResolver<ResolversTypes['Event'], "eventStream", ParentType, ContextType, RequireFields<RootSubscriptionEventStreamArgs, 'channel'>>;
};

export type Resolvers<ContextType = any> = {
  AlertEvent?: AlertEventResolvers<ContextType>;
  Event?: EventResolvers<ContextType>;
  MetricEvent?: MetricEventResolvers<ContextType>;
  RootMutation?: RootMutationResolvers<ContextType>;
  RootQuery?: RootQueryResolvers<ContextType>;
  RootSubscription?: RootSubscriptionResolvers<ContextType>;
};

