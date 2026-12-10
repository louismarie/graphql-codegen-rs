/* federation v2 multi-target */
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
  DateTime: { input: unknown; output: unknown; }
  _FieldSet: { input: unknown; output: unknown; }
};

export type CatalogHit = DigitalItem | PhysicalItem;

export type DigitalItem = InventoryItem & {
  __typename?: 'DigitalItem';
  downloadUrl: Scalars['String']['output'];
  quantity: Scalars['Int']['output'];
  sku: Scalars['ID']['output'];
};

export type InventoryItem = {
  quantity: Scalars['Int']['output'];
  sku: Scalars['ID']['output'];
};

export type PhysicalItem = InventoryItem & {
  __typename?: 'PhysicalItem';
  quantity: Scalars['Int']['output'];
  sku: Scalars['ID']['output'];
  updatedAt: Scalars['DateTime']['output'];
  warehouse: Scalars['String']['output'];
};

export type Query = {
  __typename?: 'Query';
  searchInventory: Array<CatalogHit>;
};


export type QuerySearchInventoryArgs = {
  q: Scalars['String']['input'];
};

export type WithIndex<TObject> = TObject & Record<string, any>;
export type ResolversObject<TObject> = WithIndex<TObject>;

export type ResolverTypeWrapper<T> = Promise<T> | T;

export type ReferenceResolver<TResult, TReference, TContext> = (
      reference: TReference,
      context: TContext,
      info: GraphQLResolveInfo
    ) => Promise<TResult> | TResult;

      type ScalarCheck<T, S> = S extends true ? T : NullableCheck<T, S>;
      type NullableCheck<T, S> = Maybe<T> extends T ? Maybe<ListCheck<NonNullable<T>, S>> : ListCheck<T, S>;
      type ListCheck<T, S> = T extends (infer U)[] ? NullableCheck<U, S>[] : GraphQLRecursivePick<T, S>;
      export type GraphQLRecursivePick<T, S> = { [K in keyof T & keyof S]: ScalarCheck<T[K], S[K]> };
    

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

/** Mapping of federation types */
export type FederationTypes = ResolversObject<{
  DigitalItem: DigitalItem;
  PhysicalItem: PhysicalItem;
}>;

/** Mapping of federation reference types */
export type FederationReferenceTypes = ResolversObject<{
  DigitalItem:
    ( { __typename: 'DigitalItem' }
    & GraphQLRecursivePick<FederationTypes['DigitalItem'], {"sku":true}> );
  PhysicalItem:
    ( { __typename: 'PhysicalItem' }
    & GraphQLRecursivePick<FederationTypes['PhysicalItem'], {"sku":true}> );
}>;

/** Mapping of union types */
export type ResolversUnionTypes<_RefType extends Record<string, unknown>> = ResolversObject<{
  CatalogHit:
    | ( DigitalItem )
    | ( PhysicalItem )
  ;
}>;

/** Mapping of interface types */
export type ResolversInterfaceTypes<_RefType extends Record<string, unknown>> = ResolversObject<{
  InventoryItem:
    | ( DigitalItem )
    | ( PhysicalItem )
  ;
}>;

/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = ResolversObject<{
  CatalogHit: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['CatalogHit']>;
  DateTime: ResolverTypeWrapper<Scalars['DateTime']['output']>;
  DigitalItem: ResolverTypeWrapper<DigitalItem>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  InventoryItem: ResolverTypeWrapper<ResolversInterfaceTypes<ResolversTypes>['InventoryItem']>;
  PhysicalItem: ResolverTypeWrapper<PhysicalItem>;
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
}>;

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = ResolversObject<{
  CatalogHit: ResolversUnionTypes<ResolversParentTypes>['CatalogHit'];
  DateTime: Scalars['DateTime']['output'];
  DigitalItem: DigitalItem | FederationReferenceTypes['DigitalItem'];
  String: Scalars['String']['output'];
  Int: Scalars['Int']['output'];
  ID: Scalars['ID']['output'];
  InventoryItem: ResolversInterfaceTypes<ResolversParentTypes>['InventoryItem'];
  PhysicalItem: PhysicalItem | FederationReferenceTypes['PhysicalItem'];
  Query: Record<PropertyKey, never>;
  Boolean: Scalars['Boolean']['output'];
}>;

export type CatalogHitResolvers<ContextType = any, ParentType extends ResolversParentTypes['CatalogHit'] = ResolversParentTypes['CatalogHit']> = ResolversObject<{
  __resolveType: TypeResolveFn<'DigitalItem' | 'PhysicalItem', ParentType, ContextType>;
}>;

export interface DateTimeScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['DateTime'], any> {
  name: 'DateTime';
}

export type DigitalItemResolvers<ContextType = any, ParentType extends ResolversParentTypes['DigitalItem'] = ResolversParentTypes['DigitalItem'], FederationReferenceType extends FederationReferenceTypes['DigitalItem'] = FederationReferenceTypes['DigitalItem']> = ResolversObject<{
  __resolveReference?: ReferenceResolver<Maybe<ResolversTypes['DigitalItem']> | FederationReferenceType, FederationReferenceType, ContextType>;
  downloadUrl?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  quantity?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  sku?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type InventoryItemResolvers<ContextType = any, ParentType extends ResolversParentTypes['InventoryItem'] = ResolversParentTypes['InventoryItem']> = ResolversObject<{
  __resolveType: TypeResolveFn<'DigitalItem' | 'PhysicalItem', ParentType, ContextType>;
}>;

export type PhysicalItemResolvers<ContextType = any, ParentType extends ResolversParentTypes['PhysicalItem'] = ResolversParentTypes['PhysicalItem'], FederationReferenceType extends FederationReferenceTypes['PhysicalItem'] = FederationReferenceTypes['PhysicalItem']> = ResolversObject<{
  __resolveReference?: ReferenceResolver<Maybe<ResolversTypes['PhysicalItem']> | FederationReferenceType, FederationReferenceType, ContextType>;
  quantity?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  sku?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  warehouse?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type QueryResolvers<ContextType = any, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = ResolversObject<{
  searchInventory?: Resolver<Array<ResolversTypes['CatalogHit']>, ParentType, ContextType, RequireFields<QuerySearchInventoryArgs, 'q'>>;
}>;

export type Resolvers<ContextType = any> = ResolversObject<{
  CatalogHit?: CatalogHitResolvers<ContextType>;
  DateTime?: GraphQLScalarType;
  DigitalItem?: DigitalItemResolvers<ContextType>;
  InventoryItem?: InventoryItemResolvers<ContextType>;
  PhysicalItem?: PhysicalItemResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
}>;

