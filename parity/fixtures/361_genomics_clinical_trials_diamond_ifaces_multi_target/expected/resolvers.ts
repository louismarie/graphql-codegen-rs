import type { GraphQLResolveInfo, GraphQLScalarType, GraphQLScalarTypeConfig } from 'graphql';
import type { SpecimenRow } from './models';
import type { LabCtx } from './context';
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
};

export type Audited = {
  id: Scalars['ID']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type Biospecimen = Audited & ClinicalEntity & Identifiable & {
  __typename?: 'Biospecimen';
  id: Scalars['ID']['output'];
  phase: TrialPhase;
  protocolCode: Scalars['String']['output'];
  sampleBarcode: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type ClinicalEntity = {
  id: Scalars['ID']['output'];
  protocolCode: Scalars['String']['output'];
};

export type Identifiable = {
  id: Scalars['ID']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  advanceTrialPhase: Biospecimen;
};


export type MutationAdvanceTrialPhaseArgs = {
  phase: TrialPhase;
  specimenId: Scalars['ID']['input'];
};

export type PageInfo = {
  __typename?: 'PageInfo';
  endCursor?: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
};

export type Query = {
  __typename?: 'Query';
  clinicalEntities: Array<ClinicalEntity>;
  specimen?: Maybe<Biospecimen>;
  specimens: SpecimenConnection;
};


export type QuerySpecimenArgs = {
  id: Scalars['ID']['input'];
};


export type QuerySpecimensArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SpecimenConnection = {
  __typename?: 'SpecimenConnection';
  edges: Array<SpecimenEdge>;
  nodes: Array<Biospecimen>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type SpecimenEdge = {
  __typename?: 'SpecimenEdge';
  cursor: Scalars['String']['output'];
  node: Biospecimen;
};

export type Subscription = {
  __typename?: 'Subscription';
  specimenUpdated: Biospecimen;
};


export type SubscriptionSpecimenUpdatedArgs = {
  protocolCode: Scalars['String']['input'];
};

export enum TrialPhase {
  PhaseI = 'PHASE_I',
  PhaseIi = 'PHASE_II',
  PhaseIii = 'PHASE_III',
  PhaseIv = 'PHASE_IV'
}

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
  Audited: ( SpecimenRow );
  ClinicalEntity: ( SpecimenRow );
  Identifiable: ( SpecimenRow );
}>;

/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = ResolversObject<{
  Audited: ResolverTypeWrapper<ResolversInterfaceTypes<ResolversTypes>['Audited']>;
  Biospecimen: ResolverTypeWrapper<SpecimenRow>;
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  ClinicalEntity: ResolverTypeWrapper<ResolversInterfaceTypes<ResolversTypes>['ClinicalEntity']>;
  DateTime: ResolverTypeWrapper<Scalars['DateTime']['output']>;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  Identifiable: ResolverTypeWrapper<ResolversInterfaceTypes<ResolversTypes>['Identifiable']>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  Mutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  PageInfo: ResolverTypeWrapper<PageInfo>;
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  SpecimenConnection: ResolverTypeWrapper<Omit<SpecimenConnection, 'edges' | 'nodes'> & { edges: Array<ResolversTypes['SpecimenEdge']>, nodes: Array<ResolversTypes['Biospecimen']> }>;
  SpecimenEdge: ResolverTypeWrapper<Omit<SpecimenEdge, 'node'> & { node: ResolversTypes['Biospecimen'] }>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  Subscription: ResolverTypeWrapper<Record<PropertyKey, never>>;
  TrialPhase: TrialPhase;
}>;

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = ResolversObject<{
  Audited: ResolversInterfaceTypes<ResolversParentTypes>['Audited'];
  Biospecimen: SpecimenRow;
  Boolean: Scalars['Boolean']['output'];
  ClinicalEntity: ResolversInterfaceTypes<ResolversParentTypes>['ClinicalEntity'];
  DateTime: Scalars['DateTime']['output'];
  ID: Scalars['ID']['output'];
  Identifiable: ResolversInterfaceTypes<ResolversParentTypes>['Identifiable'];
  Int: Scalars['Int']['output'];
  Mutation: Record<PropertyKey, never>;
  PageInfo: PageInfo;
  Query: Record<PropertyKey, never>;
  SpecimenConnection: Omit<SpecimenConnection, 'edges' | 'nodes'> & { edges: Array<ResolversParentTypes['SpecimenEdge']>, nodes: Array<ResolversParentTypes['Biospecimen']> };
  SpecimenEdge: Omit<SpecimenEdge, 'node'> & { node: ResolversParentTypes['Biospecimen'] };
  String: Scalars['String']['output'];
  Subscription: Record<PropertyKey, never>;
}>;

export type CostDirectiveArgs = {
  weight: Scalars['String']['input'];
};

export type CostDirectiveResolver<Result, Parent, ContextType = LabCtx, Args = CostDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type ListSizeDirectiveArgs = {
  assumedSize?: Maybe<Scalars['Int']['input']>;
  requireOneSlicingArgument?: Maybe<Scalars['Boolean']['input']>;
  sizedFields?: Maybe<Array<Scalars['String']['input']>>;
  slicingArgumentDefaultValue?: Maybe<Scalars['Int']['input']>;
  slicingArguments?: Maybe<Array<Scalars['String']['input']>>;
};

export type ListSizeDirectiveResolver<Result, Parent, ContextType = LabCtx, Args = ListSizeDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type AuditedResolvers<ContextType = LabCtx, ParentType extends ResolversParentTypes['Audited'] = ResolversParentTypes['Audited']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Biospecimen', ParentType, ContextType>;
}>;

export type BiospecimenResolvers<ContextType = LabCtx, ParentType extends ResolversParentTypes['Biospecimen'] = ResolversParentTypes['Biospecimen']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  phase?: Resolver<ResolversTypes['TrialPhase'], ParentType, ContextType>;
  protocolCode?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  sampleBarcode?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ClinicalEntityResolvers<ContextType = LabCtx, ParentType extends ResolversParentTypes['ClinicalEntity'] = ResolversParentTypes['ClinicalEntity']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Biospecimen', ParentType, ContextType>;
}>;

export interface DateTimeScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['DateTime'], any> {
  name: 'DateTime';
}

export type IdentifiableResolvers<ContextType = LabCtx, ParentType extends ResolversParentTypes['Identifiable'] = ResolversParentTypes['Identifiable']> = ResolversObject<{
  __resolveType: TypeResolveFn<'Biospecimen', ParentType, ContextType>;
}>;

export type MutationResolvers<ContextType = LabCtx, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = ResolversObject<{
  advanceTrialPhase?: Resolver<ResolversTypes['Biospecimen'], ParentType, ContextType, RequireFields<MutationAdvanceTrialPhaseArgs, 'phase' | 'specimenId'>>;
}>;

export type PageInfoResolvers<ContextType = LabCtx, ParentType extends ResolversParentTypes['PageInfo'] = ResolversParentTypes['PageInfo']> = ResolversObject<{
  endCursor?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  hasNextPage?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
}>;

export type QueryResolvers<ContextType = LabCtx, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = ResolversObject<{
  clinicalEntities?: Resolver<Array<ResolversTypes['ClinicalEntity']>, ParentType, ContextType>;
  specimen?: Resolver<Maybe<ResolversTypes['Biospecimen']>, ParentType, ContextType, RequireFields<QuerySpecimenArgs, 'id'>>;
  specimens?: Resolver<ResolversTypes['SpecimenConnection'], ParentType, ContextType, Partial<QuerySpecimensArgs>>;
}>;

export type SpecimenConnectionResolvers<ContextType = LabCtx, ParentType extends ResolversParentTypes['SpecimenConnection'] = ResolversParentTypes['SpecimenConnection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['SpecimenEdge']>, ParentType, ContextType>;
  nodes?: Resolver<Array<ResolversTypes['Biospecimen']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type SpecimenEdgeResolvers<ContextType = LabCtx, ParentType extends ResolversParentTypes['SpecimenEdge'] = ResolversParentTypes['SpecimenEdge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['Biospecimen'], ParentType, ContextType>;
}>;

export type SubscriptionResolvers<ContextType = LabCtx, ParentType extends ResolversParentTypes['Subscription'] = ResolversParentTypes['Subscription']> = ResolversObject<{
  specimenUpdated?: SubscriptionResolver<ResolversTypes['Biospecimen'], "specimenUpdated", ParentType, ContextType, RequireFields<SubscriptionSpecimenUpdatedArgs, 'protocolCode'>>;
}>;

export type Resolvers<ContextType = LabCtx> = ResolversObject<{
  Audited?: AuditedResolvers<ContextType>;
  Biospecimen?: BiospecimenResolvers<ContextType>;
  ClinicalEntity?: ClinicalEntityResolvers<ContextType>;
  DateTime?: GraphQLScalarType;
  Identifiable?: IdentifiableResolvers<ContextType>;
  Mutation?: MutationResolvers<ContextType>;
  PageInfo?: PageInfoResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  SpecimenConnection?: SpecimenConnectionResolvers<ContextType>;
  SpecimenEdge?: SpecimenEdgeResolvers<ContextType>;
  Subscription?: SubscriptionResolvers<ContextType>;
}>;

export type DirectiveResolvers<ContextType = LabCtx> = ResolversObject<{
  cost?: CostDirectiveResolver<any, any, ContextType>;
  listSize?: ListSizeDirectiveResolver<any, any, ContextType>;
}>;
