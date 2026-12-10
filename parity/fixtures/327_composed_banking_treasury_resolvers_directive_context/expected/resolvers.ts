import type { GraphQLResolveInfo, GraphQLScalarType, GraphQLScalarTypeConfig } from 'graphql';
import type { BankAccountModel } from './models';
import type { BankingContext, AuthenticatedBankerContext } from './context';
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
  Decimal: { input: string; output: string; }
};

export type AccountHolder = {
  __typename?: 'AccountHolder';
  accounts: Array<BankAccount>;
  dailyWireLimitUsd: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  kycVerified: Scalars['Boolean']['output'];
  legalName: Scalars['String']['output'];
};

export type BankAccount = {
  __typename?: 'BankAccount';
  balance: Scalars['Decimal']['output'];
  cards: Array<PaymentCard>;
  currency: Currency;
  holder: AccountHolder;
  iban: Scalars['ID']['output'];
};

export enum Currency {
  Eur = 'EUR',
  Gbp = 'GBP',
  Usd = 'USD'
}

export type Mutation = {
  __typename?: 'Mutation';
  initiateWire: WireTransfer;
};


export type MutationInitiateWireArgs = {
  amount: Scalars['Decimal']['input'];
  sourceIban: Scalars['ID']['input'];
  target: TransferTargetInput;
};

export type PaymentCard = {
  __typename?: 'PaymentCard';
  frozen: Scalars['Boolean']['output'];
  id: Scalars['ID']['output'];
  last4: Scalars['String']['output'];
};

export type Query = {
  __typename?: 'Query';
  accountHolder?: Maybe<AccountHolder>;
  bankAccount?: Maybe<BankAccount>;
};


export type QueryAccountHolderArgs = {
  id: Scalars['ID']['input'];
};


export type QueryBankAccountArgs = {
  iban: Scalars['ID']['input'];
};

export type TransferTargetInput =
  { bicAccount: Scalars['String']['input']; iban?: never; }
  |  { bicAccount?: never; iban: Scalars['ID']['input']; };

export type WireTransfer = {
  __typename?: 'WireTransfer';
  amount: Scalars['Decimal']['output'];
  currency: Currency;
  executedAt: Scalars['DateTime']['output'];
  reference: Scalars['ID']['output'];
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
  info?: GraphQLResolveInfo
) => Promise<TResult> | TResult;

export type SubscriptionSubscribeFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info?: GraphQLResolveInfo
) => AsyncIterable<TResult> | Promise<AsyncIterable<TResult>>;

export type SubscriptionResolveFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info?: GraphQLResolveInfo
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
  info?: GraphQLResolveInfo
) => Maybe<TTypes> | Promise<Maybe<TTypes>>;

export type IsTypeOfResolverFn<T = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>> = (obj: T, context: TContext, info?: GraphQLResolveInfo) => boolean | Promise<boolean>;

export type NextResolverFn<T> = () => Promise<T>;

export type DirectiveResolverFn<TResult = Record<PropertyKey, never>, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> = (
  next: NextResolverFn<TResult>,
  parent: TParent,
  args: TArgs,
  context: TContext,
  info?: GraphQLResolveInfo
) => TResult | Promise<TResult>;





/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = ResolversObject<{
  AccountHolder: ResolverTypeWrapper<Omit<AccountHolder, 'accounts'> & { accounts: Array<ResolversTypes['BankAccount']> }>;
  BankAccount: ResolverTypeWrapper<BankAccountModel>;
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  Currency: Currency;
  DateTime: ResolverTypeWrapper<Scalars['DateTime']['output']>;
  Decimal: ResolverTypeWrapper<Scalars['Decimal']['output']>;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  Mutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  PaymentCard: ResolverTypeWrapper<PaymentCard>;
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  TransferTargetInput: TransferTargetInput;
  WireTransfer: ResolverTypeWrapper<WireTransfer>;
}>;

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = ResolversObject<{
  AccountHolder: Omit<AccountHolder, 'accounts'> & { accounts: Array<ResolversParentTypes['BankAccount']> };
  BankAccount: BankAccountModel;
  Boolean: Scalars['Boolean']['output'];
  DateTime: Scalars['DateTime']['output'];
  Decimal: Scalars['Decimal']['output'];
  ID: Scalars['ID']['output'];
  Int: Scalars['Int']['output'];
  Mutation: Record<PropertyKey, never>;
  PaymentCard: PaymentCard;
  Query: Record<PropertyKey, never>;
  String: Scalars['String']['output'];
  TransferTargetInput: TransferTargetInput;
  WireTransfer: WireTransfer;
}>;

export type AuthDirectiveArgs = {
  role: Scalars['String']['input'];
};

export type AuthDirectiveResolver<Result, Parent, ContextType = BankingContext, Args = AuthDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type AccountHolderResolvers<ContextType = BankingContext, ParentType extends ResolversParentTypes['AccountHolder'] = ResolversParentTypes['AccountHolder']> = ResolversObject<{
  accounts?: Resolver<Array<ResolversTypes['BankAccount']>, ParentType, ContextType>;
  dailyWireLimitUsd?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  kycVerified?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  legalName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type BankAccountResolvers<ContextType = BankingContext, ParentType extends ResolversParentTypes['BankAccount'] = ResolversParentTypes['BankAccount']> = ResolversObject<{
  balance?: Resolver<ResolversTypes['Decimal'], ParentType, AuthenticatedBankerContext<ContextType>>;
  cards?: Resolver<Array<ResolversTypes['PaymentCard']>, ParentType, ContextType>;
  currency?: Resolver<ResolversTypes['Currency'], ParentType, ContextType>;
  holder?: Resolver<ResolversTypes['AccountHolder'], ParentType, ContextType>;
  iban?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
}>;

export interface DateTimeScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['DateTime'], any> {
  name: 'DateTime';
}

export interface DecimalScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['Decimal'], any> {
  name: 'Decimal';
}

export type MutationResolvers<ContextType = BankingContext, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = ResolversObject<{
  initiateWire?: Resolver<ResolversTypes['WireTransfer'], ParentType, ContextType, RequireFields<MutationInitiateWireArgs, 'amount' | 'sourceIban' | 'target'>>;
}>;

export type PaymentCardResolvers<ContextType = BankingContext, ParentType extends ResolversParentTypes['PaymentCard'] = ResolversParentTypes['PaymentCard']> = ResolversObject<{
  frozen?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  last4?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type QueryResolvers<ContextType = BankingContext, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = ResolversObject<{
  accountHolder?: Resolver<Maybe<ResolversTypes['AccountHolder']>, ParentType, AuthenticatedBankerContext<ContextType>, RequireFields<QueryAccountHolderArgs, 'id'>>;
  bankAccount?: Resolver<Maybe<ResolversTypes['BankAccount']>, ParentType, ContextType, RequireFields<QueryBankAccountArgs, 'iban'>>;
}>;

export type WireTransferResolvers<ContextType = BankingContext, ParentType extends ResolversParentTypes['WireTransfer'] = ResolversParentTypes['WireTransfer']> = ResolversObject<{
  amount?: Resolver<ResolversTypes['Decimal'], ParentType, ContextType>;
  currency?: Resolver<ResolversTypes['Currency'], ParentType, ContextType>;
  executedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  reference?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
}>;

export type Resolvers<ContextType = BankingContext> = ResolversObject<{
  AccountHolder?: AccountHolderResolvers<ContextType>;
  BankAccount?: BankAccountResolvers<ContextType>;
  DateTime?: GraphQLScalarType;
  Decimal?: GraphQLScalarType;
  Mutation?: MutationResolvers<ContextType>;
  PaymentCard?: PaymentCardResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  WireTransfer?: WireTransferResolvers<ContextType>;
}>;

export type DirectiveResolvers<ContextType = BankingContext> = ResolversObject<{
  auth?: AuthDirectiveResolver<any, any, ContextType>;
}>;
