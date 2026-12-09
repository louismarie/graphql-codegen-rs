import type { GraphQLResolveInfo } from 'graphql';
import type { default as MemberRow, OrgRecord } from './models';
import type { default as ApiCtx, ApiRoot } from './context';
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

export type DirectoryHit = Member | Org;

export type Entity = {
  id: Scalars['ID']['output'];
};

export type Member = Entity & {
  __typename?: 'Member';
  handle: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  org: Org;
};

export type Org = Entity & {
  __typename?: 'Org';
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  tier: Tier;
};

export type Query = {
  __typename?: 'Query';
  directory: Array<DirectoryHit>;
  org?: Maybe<Org>;
};


export type QueryDirectoryArgs = {
  q: Scalars['String']['input'];
};


export type QueryOrgArgs = {
  id: Scalars['ID']['input'];
};

/** Release tier with *\/ escape */
export enum Tier {
  Enterprise = 0,
  /** Free tier *\/ starter */
  Free = 1,
  Pro = 2
}

export type WithIndex<TObject> = TObject & Record<string, any>;
export type ResolversObject<TObject> = WithIndex<TObject>;

export type ResolverTypeWrapper<T> = Promise<T> | T;

export type Resolver<TResult, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> = ResolverFn<TResult, TParent, TContext, TArgs>;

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
  DirectoryHit:
    | ( MemberRow )
    | ( OrgRecord )
  ;
}>;

/** Mapping of interface types */
export type ResolversInterfaceTypes<_RefType extends Record<string, unknown>> = ResolversObject<{
  Entity:
    | ( MemberRow )
    | ( OrgRecord )
  ;
}>;

/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = ResolversObject<{
  Boolean: ResolverTypeWrapper<Partial<Scalars['Boolean']['output']>>;
  DirectoryHit: Partial<ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['DirectoryHit']>>;
  Entity: ResolverTypeWrapper<ResolversInterfaceTypes<ResolversTypes>['Entity']>;
  ID: ResolverTypeWrapper<Partial<Scalars['ID']['output']>>;
  Member: ResolverTypeWrapper<MemberRow>;
  Org: ResolverTypeWrapper<OrgRecord>;
  Query: ResolverTypeWrapper<ApiRoot>;
  String: ResolverTypeWrapper<Partial<Scalars['String']['output']>>;
  Tier: ResolverTypeWrapper<Partial<Tier>>;
}>;

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = ResolversObject<{
  Boolean: Partial<Scalars['Boolean']['output']>;
  DirectoryHit: Partial<ResolversUnionTypes<ResolversParentTypes>['DirectoryHit']>;
  Entity: ResolversInterfaceTypes<ResolversParentTypes>['Entity'];
  ID: Partial<Scalars['ID']['output']>;
  Member: MemberRow;
  Org: OrgRecord;
  Query: ApiRoot;
  String: Partial<Scalars['String']['output']>;
}>;

export type DirectoryHitResolvers<ContextType = ApiCtx, ParentType extends ResolversParentTypes['DirectoryHit'] = ResolversParentTypes['DirectoryHit']> = ResolversObject<{
  __resolveType?: TypeResolveFn<'Member' | 'Org', ParentType, ContextType>;
}>;

export type EntityResolvers<ContextType = ApiCtx, ParentType extends ResolversParentTypes['Entity'] = ResolversParentTypes['Entity']> = ResolversObject<{
  __resolveType?: TypeResolveFn<'Member' | 'Org', ParentType, ContextType>;
}>;

export type MemberResolvers<ContextType = ApiCtx, ParentType extends ResolversParentTypes['Member'] = ResolversParentTypes['Member']> = ResolversObject<{
  handle?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  org?: Resolver<ResolversTypes['Org'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type OrgResolvers<ContextType = ApiCtx, ParentType extends ResolversParentTypes['Org'] = ResolversParentTypes['Org']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  tier?: Resolver<ResolversTypes['Tier'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type QueryResolvers<ContextType = ApiCtx, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = ResolversObject<{
  directory?: Resolver<Array<ResolversTypes['DirectoryHit']>, ParentType, ContextType, RequireFields<QueryDirectoryArgs, 'q'>>;
  org?: Resolver<Maybe<ResolversTypes['Org']>, ParentType, ContextType, RequireFields<QueryOrgArgs, 'id'>>;
}>;

export type Resolvers<ContextType = ApiCtx> = ResolversObject<{
  DirectoryHit?: DirectoryHitResolvers<ContextType>;
  Entity?: EntityResolvers<ContextType>;
  Member?: MemberResolvers<ContextType>;
  Org?: OrgResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
}>;

