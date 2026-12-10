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

export type AppMemberType = {
  __typename?: 'Member';
  email: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  profile?: Maybe<AppProfileType>;
};

export type AppMemberLookupOneOfType =
  { email: Scalars['String']['input']; id?: never; }
  |  { email?: never; id: Scalars['ID']['input']; };

export type AppProfileType = {
  __typename?: 'Profile';
  avatarUrl?: Maybe<Scalars['String']['output']>;
  bio?: Maybe<Scalars['String']['output']>;
};

export type AppQueryType = {
  __typename?: 'Query';
  member?: Maybe<AppMemberType>;
  members: Array<AppMemberType>;
};


export type AppQueryMemberArgsType = {
  by: AppMemberLookupOneOfType;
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





/** Mapping between all available schema types and the resolvers types */
export type AppResolversTypesType = {
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  Member: ResolverTypeWrapper<AppMemberType>;
  MemberLookupOneOf: AppMemberLookupOneOfType;
  Profile: ResolverTypeWrapper<AppProfileType>;
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
};

/** Mapping between all available schema types and the resolvers parents */
export type AppResolversParentTypesType = {
  Boolean: Scalars['Boolean']['output'];
  ID: Scalars['ID']['output'];
  Member: AppMemberType;
  MemberLookupOneOf: AppMemberLookupOneOfType;
  Profile: AppProfileType;
  Query: Record<PropertyKey, never>;
  String: Scalars['String']['output'];
};

export type AppMemberResolversType<ContextType = any, ParentType extends AppResolversParentTypesType['Member'] = AppResolversParentTypesType['Member']> = {
  email?: Resolver<AppResolversTypesType['String'], ParentType, ContextType>;
  id?: Resolver<AppResolversTypesType['ID'], ParentType, ContextType>;
  profile?: Resolver<Maybe<AppResolversTypesType['Profile']>, ParentType, ContextType>;
};

export type AppProfileResolversType<ContextType = any, ParentType extends AppResolversParentTypesType['Profile'] = AppResolversParentTypesType['Profile']> = {
  avatarUrl?: Resolver<Maybe<AppResolversTypesType['String']>, ParentType, ContextType>;
  bio?: Resolver<Maybe<AppResolversTypesType['String']>, ParentType, ContextType>;
};

export type AppQueryResolversType<ContextType = any, ParentType extends AppResolversParentTypesType['Query'] = AppResolversParentTypesType['Query']> = {
  member?: Resolver<Maybe<AppResolversTypesType['Member']>, ParentType, ContextType, RequireFields<AppQueryMemberArgsType, 'by'>>;
  members?: Resolver<Array<AppResolversTypesType['Member']>, ParentType, ContextType>;
};

export type AppResolversType<ContextType = any> = {
  Member?: AppMemberResolversType<ContextType>;
  Profile?: AppProfileResolversType<ContextType>;
  Query?: AppQueryResolversType<ContextType>;
};

