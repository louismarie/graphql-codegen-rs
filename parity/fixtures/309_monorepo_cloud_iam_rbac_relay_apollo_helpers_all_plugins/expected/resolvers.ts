import type { GraphQLResolveInfo, GraphQLScalarType, GraphQLScalarTypeConfig } from 'graphql';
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
  DateTime: { input: string; output: string; }
};

export enum Effect {
  Allow = 'ALLOW',
  Deny = 'DENY'
}

export type HumanUser = Principal & {
  __typename?: 'HumanUser';
  email: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export type IamMutation = {
  __typename?: 'IamMutation';
  revokeBinding: Scalars['Boolean']['output'];
};


export type IamMutationRevokeBindingArgs = {
  id: Scalars['ID']['input'];
};

export type IamQuery = {
  __typename?: 'IamQuery';
  bindings: PolicyBindingConnection;
};


export type IamQueryBindingsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first: Scalars['Int']['input'];
};

export type PageInfo = {
  __typename?: 'PageInfo';
  endCursor?: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
};

export type PolicyBinding = {
  __typename?: 'PolicyBinding';
  effect: Effect;
  id: Scalars['ID']['output'];
  principal: Principal;
};

export type PolicyBindingConnection = {
  __typename?: 'PolicyBindingConnection';
  edges: Array<PolicyBindingEdge>;
  pageInfo: PageInfo;
};

export type PolicyBindingEdge = {
  __typename?: 'PolicyBindingEdge';
  cursor: Scalars['String']['output'];
  node: PolicyBinding;
};

export type Principal = {
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export type ServiceAccount = Principal & {
  __typename?: 'ServiceAccount';
  clientId: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  rotatedAt: Scalars['DateTime']['output'];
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
  Principal:
    | ( HumanUser )
    | ( ServiceAccount )
  ;
}>;

/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = ResolversObject<{
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  DateTime: ResolverTypeWrapper<Scalars['DateTime']['output']>;
  Effect: Effect;
  HumanUser: ResolverTypeWrapper<HumanUser>;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  IamMutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  IamQuery: ResolverTypeWrapper<Record<PropertyKey, never>>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  PageInfo: ResolverTypeWrapper<PageInfo>;
  PolicyBinding: ResolverTypeWrapper<Omit<PolicyBinding, 'principal'> & { principal: ResolversTypes['Principal'] }>;
  PolicyBindingConnection: ResolverTypeWrapper<Omit<PolicyBindingConnection, 'edges'> & { edges: Array<ResolversTypes['PolicyBindingEdge']> }>;
  PolicyBindingEdge: ResolverTypeWrapper<Omit<PolicyBindingEdge, 'node'> & { node: ResolversTypes['PolicyBinding'] }>;
  Principal: ResolverTypeWrapper<ResolversInterfaceTypes<ResolversTypes>['Principal']>;
  ServiceAccount: ResolverTypeWrapper<ServiceAccount>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
}>;

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = ResolversObject<{
  Boolean: Scalars['Boolean']['output'];
  DateTime: Scalars['DateTime']['output'];
  HumanUser: HumanUser;
  ID: Scalars['ID']['output'];
  IamMutation: Record<PropertyKey, never>;
  IamQuery: Record<PropertyKey, never>;
  Int: Scalars['Int']['output'];
  PageInfo: PageInfo;
  PolicyBinding: Omit<PolicyBinding, 'principal'> & { principal: ResolversParentTypes['Principal'] };
  PolicyBindingConnection: Omit<PolicyBindingConnection, 'edges'> & { edges: Array<ResolversParentTypes['PolicyBindingEdge']> };
  PolicyBindingEdge: Omit<PolicyBindingEdge, 'node'> & { node: ResolversParentTypes['PolicyBinding'] };
  Principal: ResolversInterfaceTypes<ResolversParentTypes>['Principal'];
  ServiceAccount: ServiceAccount;
  String: Scalars['String']['output'];
}>;

export interface DateTimeScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['DateTime'], any> {
  name: 'DateTime';
}

export type HumanUserResolvers<ContextType = any, ParentType extends ResolversParentTypes['HumanUser'] = ResolversParentTypes['HumanUser']> = ResolversObject<{
  email?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type IamMutationResolvers<ContextType = any, ParentType extends ResolversParentTypes['IamMutation'] = ResolversParentTypes['IamMutation']> = ResolversObject<{
  revokeBinding?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType, RequireFields<IamMutationRevokeBindingArgs, 'id'>>;
}>;

export type IamQueryResolvers<ContextType = any, ParentType extends ResolversParentTypes['IamQuery'] = ResolversParentTypes['IamQuery']> = ResolversObject<{
  bindings?: Resolver<ResolversTypes['PolicyBindingConnection'], ParentType, ContextType, RequireFields<IamQueryBindingsArgs, 'first'>>;
}>;

export type PageInfoResolvers<ContextType = any, ParentType extends ResolversParentTypes['PageInfo'] = ResolversParentTypes['PageInfo']> = ResolversObject<{
  endCursor?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  hasNextPage?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
}>;

export type PolicyBindingResolvers<ContextType = any, ParentType extends ResolversParentTypes['PolicyBinding'] = ResolversParentTypes['PolicyBinding']> = ResolversObject<{
  effect?: Resolver<ResolversTypes['Effect'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  principal?: Resolver<ResolversTypes['Principal'], ParentType, ContextType>;
}>;

export type PolicyBindingConnectionResolvers<ContextType = any, ParentType extends ResolversParentTypes['PolicyBindingConnection'] = ResolversParentTypes['PolicyBindingConnection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['PolicyBindingEdge']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
}>;

export type PolicyBindingEdgeResolvers<ContextType = any, ParentType extends ResolversParentTypes['PolicyBindingEdge'] = ResolversParentTypes['PolicyBindingEdge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['PolicyBinding'], ParentType, ContextType>;
}>;

export type PrincipalResolvers<ContextType = any, ParentType extends ResolversParentTypes['Principal'] = ResolversParentTypes['Principal']> = ResolversObject<{
  __resolveType: TypeResolveFn<'HumanUser' | 'ServiceAccount', ParentType, ContextType>;
}>;

export type ServiceAccountResolvers<ContextType = any, ParentType extends ResolversParentTypes['ServiceAccount'] = ResolversParentTypes['ServiceAccount']> = ResolversObject<{
  clientId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  rotatedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Resolvers<ContextType = any> = ResolversObject<{
  DateTime?: GraphQLScalarType;
  HumanUser?: HumanUserResolvers<ContextType>;
  IamMutation?: IamMutationResolvers<ContextType>;
  IamQuery?: IamQueryResolvers<ContextType>;
  PageInfo?: PageInfoResolvers<ContextType>;
  PolicyBinding?: PolicyBindingResolvers<ContextType>;
  PolicyBindingConnection?: PolicyBindingConnectionResolvers<ContextType>;
  PolicyBindingEdge?: PolicyBindingEdgeResolvers<ContextType>;
  Principal?: PrincipalResolvers<ContextType>;
  ServiceAccount?: ServiceAccountResolvers<ContextType>;
}>;

