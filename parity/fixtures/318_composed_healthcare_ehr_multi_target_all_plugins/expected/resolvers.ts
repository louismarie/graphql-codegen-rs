import type { GraphQLResolveInfo, GraphQLScalarType, GraphQLScalarTypeConfig } from 'graphql';
import type { ClinicalContext } from './context';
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
  Money: { input: number; output: number; }
};

export type Encounter = {
  __typename?: 'Encounter';
  admittedAt: Scalars['DateTime']['output'];
  copayDue: Scalars['Money']['output'];
  id: Scalars['ID']['output'];
  insuranceClaimId?: Maybe<Scalars['String']['output']>;
  notes: Scalars['String']['output'];
  patient: Patient;
  triage: TriageLevel;
};

export type IssueRxInput = {
  dosageMg: Scalars['Int']['input'];
  medication: Scalars['String']['input'];
  mrn: Scalars['ID']['input'];
};

export type Mutation = {
  __typename?: 'Mutation';
  issuePrescription: Prescription;
};


export type MutationIssuePrescriptionArgs = {
  input: IssueRxInput;
};

export type Patient = {
  __typename?: 'Patient';
  birthYear: Scalars['Int']['output'];
  encounters: Array<Encounter>;
  fullName: Scalars['String']['output'];
  mrn: Scalars['ID']['output'];
  pediatricDosingEligible: Scalars['Boolean']['output'];
  prescriptions: Array<Prescription>;
};

export type Prescription = {
  __typename?: 'Prescription';
  dosageMg: Scalars['Int']['output'];
  issuedAt: Scalars['DateTime']['output'];
  medication: Scalars['String']['output'];
  rxNumber: Scalars['ID']['output'];
};

export type Query = {
  __typename?: 'Query';
  encounter?: Maybe<Encounter>;
  patient?: Maybe<Patient>;
};


export type QueryEncounterArgs = {
  id: Scalars['ID']['input'];
};


export type QueryPatientArgs = {
  mrn: Scalars['ID']['input'];
};

export type Subscription = {
  __typename?: 'Subscription';
  encounterStatusChanged: Encounter;
};


export type SubscriptionEncounterStatusChangedArgs = {
  mrn: Scalars['ID']['input'];
};

export enum TriageLevel {
  Emergent = 'EMERGENT',
  Routine = 'ROUTINE',
  Urgent = 'URGENT'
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





/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = ResolversObject<{
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  DateTime: ResolverTypeWrapper<Scalars['DateTime']['output']>;
  Encounter: ResolverTypeWrapper<Encounter>;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  IssueRxInput: IssueRxInput;
  Money: ResolverTypeWrapper<Scalars['Money']['output']>;
  Mutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  Patient: ResolverTypeWrapper<Patient>;
  Prescription: ResolverTypeWrapper<Prescription>;
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  Subscription: ResolverTypeWrapper<Record<PropertyKey, never>>;
  TriageLevel: TriageLevel;
}>;

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = ResolversObject<{
  Boolean: Scalars['Boolean']['output'];
  DateTime: Scalars['DateTime']['output'];
  Encounter: Encounter;
  ID: Scalars['ID']['output'];
  Int: Scalars['Int']['output'];
  IssueRxInput: IssueRxInput;
  Money: Scalars['Money']['output'];
  Mutation: Record<PropertyKey, never>;
  Patient: Patient;
  Prescription: Prescription;
  Query: Record<PropertyKey, never>;
  String: Scalars['String']['output'];
  Subscription: Record<PropertyKey, never>;
}>;

export interface DateTimeScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['DateTime'], any> {
  name: 'DateTime';
}

export type EncounterResolvers<ContextType = ClinicalContext, ParentType extends ResolversParentTypes['Encounter'] = ResolversParentTypes['Encounter']> = ResolversObject<{
  admittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  copayDue?: Resolver<ResolversTypes['Money'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  insuranceClaimId?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  notes?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  patient?: Resolver<ResolversTypes['Patient'], ParentType, ContextType>;
  triage?: Resolver<ResolversTypes['TriageLevel'], ParentType, ContextType>;
}>;

export interface MoneyScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['Money'], any> {
  name: 'Money';
}

export type MutationResolvers<ContextType = ClinicalContext, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = ResolversObject<{
  issuePrescription?: Resolver<ResolversTypes['Prescription'], ParentType, ContextType, RequireFields<MutationIssuePrescriptionArgs, 'input'>>;
}>;

export type PatientResolvers<ContextType = ClinicalContext, ParentType extends ResolversParentTypes['Patient'] = ResolversParentTypes['Patient']> = ResolversObject<{
  birthYear?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  encounters?: Resolver<Array<ResolversTypes['Encounter']>, ParentType, ContextType>;
  fullName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  mrn?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  pediatricDosingEligible?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  prescriptions?: Resolver<Array<ResolversTypes['Prescription']>, ParentType, ContextType>;
}>;

export type PrescriptionResolvers<ContextType = ClinicalContext, ParentType extends ResolversParentTypes['Prescription'] = ResolversParentTypes['Prescription']> = ResolversObject<{
  dosageMg?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  issuedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  medication?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  rxNumber?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
}>;

export type QueryResolvers<ContextType = ClinicalContext, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = ResolversObject<{
  encounter?: Resolver<Maybe<ResolversTypes['Encounter']>, ParentType, ContextType, RequireFields<QueryEncounterArgs, 'id'>>;
  patient?: Resolver<Maybe<ResolversTypes['Patient']>, ParentType, ContextType, RequireFields<QueryPatientArgs, 'mrn'>>;
}>;

export type SubscriptionResolvers<ContextType = ClinicalContext, ParentType extends ResolversParentTypes['Subscription'] = ResolversParentTypes['Subscription']> = ResolversObject<{
  encounterStatusChanged?: SubscriptionResolver<ResolversTypes['Encounter'], "encounterStatusChanged", ParentType, ContextType, RequireFields<SubscriptionEncounterStatusChangedArgs, 'mrn'>>;
}>;

export type Resolvers<ContextType = ClinicalContext> = ResolversObject<{
  DateTime?: GraphQLScalarType;
  Encounter?: EncounterResolvers<ContextType>;
  Money?: GraphQLScalarType;
  Mutation?: MutationResolvers<ContextType>;
  Patient?: PatientResolvers<ContextType>;
  Prescription?: PrescriptionResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  Subscription?: SubscriptionResolvers<ContextType>;
}>;

