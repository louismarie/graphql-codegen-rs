import type { GraphQLResolveInfo, GraphQLScalarType, GraphQLScalarTypeConfig } from 'graphql';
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
};

export type Episode = MediaAsset & {
  __typename?: 'Episode';
  id: Scalars['ID']['output'];
  number: Scalars['Int']['output'];
  season: Scalars['Int']['output'];
  title: Scalars['String']['output'];
};

export type MediaAsset = {
  id: Scalars['ID']['output'];
  title: Scalars['String']['output'];
};

export type Movie = MediaAsset & {
  __typename?: 'Movie';
  id: Scalars['ID']['output'];
  runtimeMin: Scalars['Int']['output'];
  title: Scalars['String']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  reportProgress: PlaybackEvent;
};


export type MutationReportProgressArgs = {
  assetId: Scalars['ID']['input'];
  positionSec: Scalars['Int']['input'];
  quality?: InputMaybe<StreamQuality>;
};

export type Playable = Episode | Movie;

export type PlaybackEvent = {
  __typename?: 'PlaybackEvent';
  assetId: Scalars['ID']['output'];
  at: Scalars['DateTime']['output'];
  positionSec: Scalars['Int']['output'];
  quality: StreamQuality;
};

export type Query = {
  __typename?: 'Query';
  catalog: Array<Playable>;
};


export type QueryCatalogArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
};

export enum StreamQuality {
  Hd = 'HD',
  Sd = 'SD',
  Uhd = 'UHD'
}

export type Subscription = {
  __typename?: 'Subscription';
  playbackSynced: PlaybackEvent;
};


export type SubscriptionPlaybackSyncedArgs = {
  profileId: Scalars['ID']['input'];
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
  Playable:
    | ( Episode )
    | ( Movie )
  ;
}>;

/** Mapping of interface types */
export type ResolversInterfaceTypes<_RefType extends Record<string, unknown>> = ResolversObject<{
  MediaAsset:
    | ( Episode )
    | ( Movie )
  ;
}>;

/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = ResolversObject<{
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  DateTime: ResolverTypeWrapper<Scalars['DateTime']['output']>;
  Episode: ResolverTypeWrapper<Episode>;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  MediaAsset: ResolverTypeWrapper<ResolversInterfaceTypes<ResolversTypes>['MediaAsset']>;
  Movie: ResolverTypeWrapper<Movie>;
  Mutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  Playable: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['Playable']>;
  PlaybackEvent: ResolverTypeWrapper<PlaybackEvent>;
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  StreamQuality: StreamQuality;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  Subscription: ResolverTypeWrapper<Record<PropertyKey, never>>;
}>;

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = ResolversObject<{
  Boolean: Scalars['Boolean']['output'];
  DateTime: Scalars['DateTime']['output'];
  Episode: Episode;
  ID: Scalars['ID']['output'];
  Int: Scalars['Int']['output'];
  MediaAsset: ResolversInterfaceTypes<ResolversParentTypes>['MediaAsset'];
  Movie: Movie;
  Mutation: Record<PropertyKey, never>;
  Playable: ResolversUnionTypes<ResolversParentTypes>['Playable'];
  PlaybackEvent: PlaybackEvent;
  Query: Record<PropertyKey, never>;
  String: Scalars['String']['output'];
  Subscription: Record<PropertyKey, never>;
}>;

export interface DateTimeScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['DateTime'], any> {
  name: 'DateTime';
}

export type EpisodeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Episode'] = ResolversParentTypes['Episode']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  number?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  season?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type MediaAssetResolvers<ContextType = any, ParentType extends ResolversParentTypes['MediaAsset'] = ResolversParentTypes['MediaAsset']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Episode' | 'Movie', ParentType, ContextType>;
}>;

export type MovieResolvers<ContextType = any, ParentType extends ResolversParentTypes['Movie'] = ResolversParentTypes['Movie']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  runtimeMin?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type MutationResolvers<ContextType = any, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = ResolversObject<{
  reportProgress?: Resolver<ResolversTypes['PlaybackEvent'], ParentType, ContextType, RequireFields<MutationReportProgressArgs, 'assetId' | 'positionSec' | 'quality'>>;
}>;

export type PlayableResolvers<ContextType = any, ParentType extends ResolversParentTypes['Playable'] = ResolversParentTypes['Playable']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Episode' | 'Movie', ParentType, ContextType>;
}>;

export type PlaybackEventResolvers<ContextType = any, ParentType extends ResolversParentTypes['PlaybackEvent'] = ResolversParentTypes['PlaybackEvent']> = ResolversObject<{
  assetId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  at?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  positionSec?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  quality?: Resolver<ResolversTypes['StreamQuality'], ParentType, ContextType>;
}>;

export type QueryResolvers<ContextType = any, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = ResolversObject<{
  catalog?: Resolver<Array<ResolversTypes['Playable']>, ParentType, ContextType, RequireFields<QueryCatalogArgs, 'limit'>>;
}>;

export type SubscriptionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Subscription'] = ResolversParentTypes['Subscription']> = ResolversObject<{
  playbackSynced?: SubscriptionResolver<ResolversTypes['PlaybackEvent'], "playbackSynced", ParentType, ContextType, RequireFields<SubscriptionPlaybackSyncedArgs, 'profileId'>>;
}>;

export type Resolvers<ContextType = any> = ResolversObject<{
  DateTime?: GraphQLScalarType;
  Episode?: EpisodeResolvers<ContextType>;
  MediaAsset?: MediaAssetResolvers<ContextType>;
  Movie?: MovieResolvers<ContextType>;
  Mutation?: MutationResolvers<ContextType>;
  Playable?: PlayableResolvers<ContextType>;
  PlaybackEvent?: PlaybackEventResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  Subscription?: SubscriptionResolvers<ContextType>;
}>;

