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

export type Audited = {
  id: Scalars['ID']['output'];
  updatedAt: Scalars['String']['output'];
};

export type EntityLookupOneOf =
  { id: Scalars['ID']['input']; repoName?: never; }
  |  { id?: never; repoName: Scalars['String']['input']; };

export type Issue = Audited & Named & Node & {
  __typename?: 'Issue';
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  number: Scalars['Int']['output'];
  repo: Repo;
  updatedAt: Scalars['String']['output'];
};

export type Named = {
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export type Node = {
  id: Scalars['ID']['output'];
};

export type Repo = Audited & Named & Node & {
  __typename?: 'Repo';
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  stars: Scalars['Int']['output'];
  updatedAt: Scalars['String']['output'];
};

export type WorkspaceMutation = {
  __typename?: 'WorkspaceMutation';
  starRepo: Repo;
};


export type WorkspaceMutationStarRepoArgs = {
  by: EntityLookupOneOf;
};

export type WorkspaceQuery = {
  __typename?: 'WorkspaceQuery';
  lookup?: Maybe<Audited>;
};


export type WorkspaceQueryLookupArgs = {
  by: EntityLookupOneOf;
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
  Audited:
    | ( Issue )
    | ( Repo )
  ;
  Named:
    | ( Issue )
    | ( Repo )
  ;
  Node:
    | ( Issue )
    | ( Repo )
  ;
};

/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = {
  Audited: ResolverTypeWrapper<ResolversInterfaceTypes<ResolversTypes>['Audited']>;
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  EntityLookupOneOf: EntityLookupOneOf;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  Issue: ResolverTypeWrapper<Issue>;
  Named: ResolverTypeWrapper<ResolversInterfaceTypes<ResolversTypes>['Named']>;
  Node: ResolverTypeWrapper<ResolversInterfaceTypes<ResolversTypes>['Node']>;
  Repo: ResolverTypeWrapper<Repo>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  WorkspaceMutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  WorkspaceQuery: ResolverTypeWrapper<Record<PropertyKey, never>>;
};

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = {
  Audited: ResolversInterfaceTypes<ResolversParentTypes>['Audited'];
  Boolean: Scalars['Boolean']['output'];
  EntityLookupOneOf: EntityLookupOneOf;
  ID: Scalars['ID']['output'];
  Int: Scalars['Int']['output'];
  Issue: Issue;
  Named: ResolversInterfaceTypes<ResolversParentTypes>['Named'];
  Node: ResolversInterfaceTypes<ResolversParentTypes>['Node'];
  Repo: Repo;
  String: Scalars['String']['output'];
  WorkspaceMutation: Record<PropertyKey, never>;
  WorkspaceQuery: Record<PropertyKey, never>;
};

export type AuditedResolvers<ContextType = any, ParentType extends ResolversParentTypes['Audited'] = ResolversParentTypes['Audited']> = {
  __resolveType: TypeResolveFn<'Issue' | 'Repo', ParentType, ContextType>;
};

export type IssueResolvers<ContextType = any, ParentType extends ResolversParentTypes['Issue'] = ResolversParentTypes['Issue']> = {
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  number?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  repo?: Resolver<ResolversTypes['Repo'], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type NamedResolvers<ContextType = any, ParentType extends ResolversParentTypes['Named'] = ResolversParentTypes['Named']> = {
  __resolveType: TypeResolveFn<'Issue' | 'Repo', ParentType, ContextType>;
};

export type NodeResolvers<ContextType = any, ParentType extends ResolversParentTypes['Node'] = ResolversParentTypes['Node']> = {
  __resolveType: TypeResolveFn<'Issue' | 'Repo', ParentType, ContextType>;
};

export type RepoResolvers<ContextType = any, ParentType extends ResolversParentTypes['Repo'] = ResolversParentTypes['Repo']> = {
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  stars?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type WorkspaceMutationResolvers<ContextType = any, ParentType extends ResolversParentTypes['WorkspaceMutation'] = ResolversParentTypes['WorkspaceMutation']> = {
  starRepo?: Resolver<ResolversTypes['Repo'], ParentType, ContextType, RequireFields<WorkspaceMutationStarRepoArgs, 'by'>>;
};

export type WorkspaceQueryResolvers<ContextType = any, ParentType extends ResolversParentTypes['WorkspaceQuery'] = ResolversParentTypes['WorkspaceQuery']> = {
  lookup?: Resolver<Maybe<ResolversTypes['Audited']>, ParentType, ContextType, RequireFields<WorkspaceQueryLookupArgs, 'by'>>;
};

export type Resolvers<ContextType = any> = {
  Audited?: AuditedResolvers<ContextType>;
  Issue?: IssueResolvers<ContextType>;
  Named?: NamedResolvers<ContextType>;
  Node?: NodeResolvers<ContextType>;
  Repo?: RepoResolvers<ContextType>;
  WorkspaceMutation?: WorkspaceMutationResolvers<ContextType>;
  WorkspaceQuery?: WorkspaceQueryResolvers<ContextType>;
};

