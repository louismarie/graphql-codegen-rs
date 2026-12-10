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
  Decimal: { input: string; output: string; }
  _FieldSet: { input: unknown; output: unknown; }
};

export type Billable = {
  amount: Scalars['Decimal']['output'];
  id: Scalars['ID']['output'];
};

export type CreditNote = Billable & {
  __typename?: 'CreditNote';
  amount: Scalars['Decimal']['output'];
  id: Scalars['ID']['output'];
  reason: Scalars['String']['output'];
};

export type Invoice = Billable & {
  __typename?: 'Invoice';
  amount: Scalars['Decimal']['output'];
  id: Scalars['ID']['output'];
  internalCost?: Maybe<Scalars['Decimal']['output']>;
  issuedAt: Scalars['DateTime']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  upgradePlan: SubscriptionAccount;
};


export type MutationUpgradePlanArgs = {
  target: SubscriptionTarget;
  tier: PlanTier;
};

export enum PlanTier {
  Enterprise = 'ENTERPRISE',
  Free = 'FREE',
  Pro = 'PRO'
}

export type Query = {
  __typename?: 'Query';
  subscriptionAccount?: Maybe<SubscriptionAccount>;
};


export type QuerySubscriptionAccountArgs = {
  target: SubscriptionTarget;
};

export type Subscription = {
  __typename?: 'Subscription';
  invoiceIssued: Invoice;
};


export type SubscriptionInvoiceIssuedArgs = {
  orgId: Scalars['ID']['input'];
};

export type SubscriptionAccount = {
  __typename?: 'SubscriptionAccount';
  id: Scalars['ID']['output'];
  latestBillable?: Maybe<Billable>;
  tier: PlanTier;
};

export type SubscriptionTarget =
  { byOrgId: Scalars['ID']['input']; byStripeCustomerId?: never; }
  |  { byOrgId?: never; byStripeCustomerId: Scalars['String']['input']; };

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
  CreditNote: CreditNote;
  Invoice: Invoice;
  SubscriptionAccount: SubscriptionAccount;
}>;

/** Mapping of federation reference types */
export type FederationReferenceTypes = ResolversObject<{
  CreditNote:
    ( { __typename: 'CreditNote' }
    & GraphQLRecursivePick<FederationTypes['CreditNote'], {"id":true}> );
  Invoice:
    ( { __typename: 'Invoice' }
    & GraphQLRecursivePick<FederationTypes['Invoice'], {"id":true}> );
  SubscriptionAccount:
    ( { __typename: 'SubscriptionAccount' }
    & GraphQLRecursivePick<FederationTypes['SubscriptionAccount'], {"id":true}> );
}>;


/** Mapping of interface types */
export type ResolversInterfaceTypes<_RefType extends Record<string, unknown>> = ResolversObject<{
  Billable:
    | ( CreditNote )
    | ( Invoice )
  ;
}>;

/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = ResolversObject<{
  Billable: ResolverTypeWrapper<ResolversInterfaceTypes<ResolversTypes>['Billable']>;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  CreditNote: ResolverTypeWrapper<CreditNote>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  DateTime: ResolverTypeWrapper<Scalars['DateTime']['output']>;
  Decimal: ResolverTypeWrapper<Scalars['Decimal']['output']>;
  Invoice: ResolverTypeWrapper<Invoice>;
  Mutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  PlanTier: PlanTier;
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  Subscription: ResolverTypeWrapper<Record<PropertyKey, never>>;
  SubscriptionAccount: ResolverTypeWrapper<Omit<SubscriptionAccount, 'latestBillable'> & { latestBillable?: Maybe<ResolversTypes['Billable']> }>;
  SubscriptionTarget: SubscriptionTarget;
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
}>;

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = ResolversObject<{
  Billable: ResolversInterfaceTypes<ResolversParentTypes>['Billable'];
  ID: Scalars['ID']['output'];
  CreditNote: CreditNote | FederationReferenceTypes['CreditNote'];
  String: Scalars['String']['output'];
  DateTime: Scalars['DateTime']['output'];
  Decimal: Scalars['Decimal']['output'];
  Invoice: Invoice | FederationReferenceTypes['Invoice'];
  Mutation: Record<PropertyKey, never>;
  Query: Record<PropertyKey, never>;
  Subscription: Record<PropertyKey, never>;
  SubscriptionAccount: Omit<SubscriptionAccount, 'latestBillable'> & { latestBillable?: Maybe<ResolversParentTypes['Billable']> } | FederationReferenceTypes['SubscriptionAccount'];
  SubscriptionTarget: SubscriptionTarget;
  Boolean: Scalars['Boolean']['output'];
}>;

export type AuditLogDirectiveArgs = {
  category: Scalars['String']['input'];
};

export type AuditLogDirectiveResolver<Result, Parent, ContextType = any, Args = AuditLogDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type BillableResolvers<ContextType = any, ParentType extends ResolversParentTypes['Billable'] = ResolversParentTypes['Billable']> = ResolversObject<{
  __resolveType: TypeResolveFn<'CreditNote' | 'Invoice', ParentType, ContextType>;
}>;

export type CreditNoteResolvers<ContextType = any, ParentType extends ResolversParentTypes['CreditNote'] = ResolversParentTypes['CreditNote'], FederationReferenceType extends FederationReferenceTypes['CreditNote'] = FederationReferenceTypes['CreditNote']> = ResolversObject<{
  __resolveReference?: ReferenceResolver<Maybe<ResolversTypes['CreditNote']> | FederationReferenceType, FederationReferenceType, ContextType>;
  amount?: Resolver<ResolversTypes['Decimal'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  reason?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export interface DateTimeScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['DateTime'], any> {
  name: 'DateTime';
}

export interface DecimalScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['Decimal'], any> {
  name: 'Decimal';
}

export type InvoiceResolvers<ContextType = any, ParentType extends ResolversParentTypes['Invoice'] = ResolversParentTypes['Invoice'], FederationReferenceType extends FederationReferenceTypes['Invoice'] = FederationReferenceTypes['Invoice']> = ResolversObject<{
  __resolveReference?: ReferenceResolver<Maybe<ResolversTypes['Invoice']> | FederationReferenceType, FederationReferenceType, ContextType>;
  amount?: Resolver<ResolversTypes['Decimal'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  internalCost?: Resolver<Maybe<ResolversTypes['Decimal']>, ParentType, ContextType>;
  issuedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type MutationResolvers<ContextType = any, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = ResolversObject<{
  upgradePlan?: Resolver<ResolversTypes['SubscriptionAccount'], ParentType, ContextType, RequireFields<MutationUpgradePlanArgs, 'target' | 'tier'>>;
}>;

export type QueryResolvers<ContextType = any, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = ResolversObject<{
  subscriptionAccount?: Resolver<Maybe<ResolversTypes['SubscriptionAccount']>, ParentType, ContextType, RequireFields<QuerySubscriptionAccountArgs, 'target'>>;
}>;

export type SubscriptionResolvers<ContextType = any, ParentType extends ResolversParentTypes['Subscription'] = ResolversParentTypes['Subscription']> = ResolversObject<{
  invoiceIssued?: SubscriptionResolver<ResolversTypes['Invoice'], "invoiceIssued", ParentType, ContextType, RequireFields<SubscriptionInvoiceIssuedArgs, 'orgId'>>;
}>;

export type SubscriptionAccountResolvers<ContextType = any, ParentType extends ResolversParentTypes['SubscriptionAccount'] = ResolversParentTypes['SubscriptionAccount'], FederationReferenceType extends FederationReferenceTypes['SubscriptionAccount'] = FederationReferenceTypes['SubscriptionAccount']> = ResolversObject<{
  __resolveReference?: ReferenceResolver<Maybe<ResolversTypes['SubscriptionAccount']> | FederationReferenceType, FederationReferenceType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  latestBillable?: Resolver<Maybe<ResolversTypes['Billable']>, ParentType, ContextType>;
  tier?: Resolver<ResolversTypes['PlanTier'], ParentType, ContextType>;
}>;

export type Resolvers<ContextType = any> = ResolversObject<{
  Billable?: BillableResolvers<ContextType>;
  CreditNote?: CreditNoteResolvers<ContextType>;
  DateTime?: GraphQLScalarType;
  Decimal?: GraphQLScalarType;
  Invoice?: InvoiceResolvers<ContextType>;
  Mutation?: MutationResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  Subscription?: SubscriptionResolvers<ContextType>;
  SubscriptionAccount?: SubscriptionAccountResolvers<ContextType>;
}>;

export type DirectiveResolvers<ContextType = any> = ResolversObject<{
  auditLog?: AuditLogDirectiveResolver<any, any, ContextType>;
}>;
