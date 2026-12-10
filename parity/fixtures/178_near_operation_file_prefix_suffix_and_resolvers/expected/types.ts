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

export type GqlAccountDto = GqlNodeDto & {
  __typename?: 'Account';
  email: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  role: GqlRoleDto;
};

export type GqlMutationDto = {
  __typename?: 'Mutation';
  updateRole: GqlAccountDto;
};


export type GqlMutationUpdateRoleArgsDto = {
  id: Scalars['ID']['input'];
  role: GqlRoleDto;
};

export type GqlNodeDto = {
  id: Scalars['ID']['output'];
};

export type GqlProjectDto = GqlNodeDto & {
  __typename?: 'Project';
  id: Scalars['ID']['output'];
  owner: GqlAccountDto;
  slug: Scalars['String']['output'];
};

export type GqlQueryDto = {
  __typename?: 'Query';
  account?: Maybe<GqlAccountDto>;
  node?: Maybe<GqlNodeDto>;
  project?: Maybe<GqlProjectDto>;
};


export type GqlQueryAccountArgsDto = {
  id: Scalars['ID']['input'];
};


export type GqlQueryNodeArgsDto = {
  id: Scalars['ID']['input'];
};


export type GqlQueryProjectArgsDto = {
  slug: Scalars['String']['input'];
};

export enum GqlRoleDto {
  AdminDto = 'ADMIN',
  EditorDto = 'EDITOR',
  ViewerDto = 'VIEWER'
}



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
export type GqlResolversInterfaceTypesDto<_RefType extends Record<string, unknown>> = {
  Node:
    | ( GqlAccountDto )
    | ( GqlProjectDto )
  ;
};

/** Mapping between all available schema types and the resolvers types */
export type GqlResolversTypesDto = {
  Account: ResolverTypeWrapper<GqlAccountDto>;
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  Mutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  Node: ResolverTypeWrapper<GqlResolversInterfaceTypesDto<GqlResolversTypesDto>['Node']>;
  Project: ResolverTypeWrapper<GqlProjectDto>;
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  Role: GqlRoleDto;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
};

/** Mapping between all available schema types and the resolvers parents */
export type GqlResolversParentTypesDto = {
  Account: GqlAccountDto;
  Boolean: Scalars['Boolean']['output'];
  ID: Scalars['ID']['output'];
  Mutation: Record<PropertyKey, never>;
  Node: GqlResolversInterfaceTypesDto<GqlResolversParentTypesDto>['Node'];
  Project: GqlProjectDto;
  Query: Record<PropertyKey, never>;
  String: Scalars['String']['output'];
};

export type GqlAccountResolversDto<ContextType = any, ParentType extends GqlResolversParentTypesDto['Account'] = GqlResolversParentTypesDto['Account']> = {
  email?: Resolver<GqlResolversTypesDto['String'], ParentType, ContextType>;
  id?: Resolver<GqlResolversTypesDto['ID'], ParentType, ContextType>;
  role?: Resolver<GqlResolversTypesDto['Role'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type GqlMutationResolversDto<ContextType = any, ParentType extends GqlResolversParentTypesDto['Mutation'] = GqlResolversParentTypesDto['Mutation']> = {
  updateRole?: Resolver<GqlResolversTypesDto['Account'], ParentType, ContextType, RequireFields<GqlMutationUpdateRoleArgsDto, 'id' | 'role'>>;
};

export type GqlNodeResolversDto<ContextType = any, ParentType extends GqlResolversParentTypesDto['Node'] = GqlResolversParentTypesDto['Node']> = {
  __resolveType: TypeResolveFn<'Account' | 'Project', ParentType, ContextType>;
};

export type GqlProjectResolversDto<ContextType = any, ParentType extends GqlResolversParentTypesDto['Project'] = GqlResolversParentTypesDto['Project']> = {
  id?: Resolver<GqlResolversTypesDto['ID'], ParentType, ContextType>;
  owner?: Resolver<GqlResolversTypesDto['Account'], ParentType, ContextType>;
  slug?: Resolver<GqlResolversTypesDto['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type GqlQueryResolversDto<ContextType = any, ParentType extends GqlResolversParentTypesDto['Query'] = GqlResolversParentTypesDto['Query']> = {
  account?: Resolver<Maybe<GqlResolversTypesDto['Account']>, ParentType, ContextType, RequireFields<GqlQueryAccountArgsDto, 'id'>>;
  node?: Resolver<Maybe<GqlResolversTypesDto['Node']>, ParentType, ContextType, RequireFields<GqlQueryNodeArgsDto, 'id'>>;
  project?: Resolver<Maybe<GqlResolversTypesDto['Project']>, ParentType, ContextType, RequireFields<GqlQueryProjectArgsDto, 'slug'>>;
};

export type GqlResolversDto<ContextType = any> = {
  Account?: GqlAccountResolversDto<ContextType>;
  Mutation?: GqlMutationResolversDto<ContextType>;
  Node?: GqlNodeResolversDto<ContextType>;
  Project?: GqlProjectResolversDto<ContextType>;
  Query?: GqlQueryResolversDto<ContextType>;
};

