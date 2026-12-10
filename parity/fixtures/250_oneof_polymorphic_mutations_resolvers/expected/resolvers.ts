import type { GraphQLResolveInfo, GraphQLScalarType, GraphQLScalarTypeConfig } from 'graphql';
import type { BillingContext } from './context';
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
};

export type BankTransferInput = {
  bic: Scalars['String']['input'];
  iban: Scalars['String']['input'];
};

export type CardPaymentInput = {
  cvv: Scalars['String']['input'];
  token: Scalars['String']['input'];
};

export const Currency = {
  Eur: 'EUR',
  Gbp: 'GBP',
  Usd: 'USD'
} as const;

export type Currency = typeof Currency[keyof typeof Currency];
export type Customer = {
  __typename?: 'Customer';
  email: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export type LookupCustomerInput =
  { email: Scalars['String']['input']; externalRef?: never; id?: never; }
  |  { email?: never; externalRef: Scalars['String']['input']; id?: never; }
  |  { email?: never; externalRef?: never; id: Scalars['ID']['input']; };

export type Mutation = {
  __typename?: 'Mutation';
  chargeCustomer: PaymentReceipt;
};


export type MutationChargeCustomerArgs = {
  amountCents: Scalars['Int']['input'];
  currency?: InputMaybe<Currency>;
  customer: LookupCustomerInput;
  method: PaymentMethodInput;
};

export type PaymentMethodInput =
  { bankTransfer: BankTransferInput; card?: never; wallet?: never; }
  |  { bankTransfer?: never; card: CardPaymentInput; wallet?: never; }
  |  { bankTransfer?: never; card?: never; wallet: WalletPaymentInput; };

export type PaymentReceipt = {
  __typename?: 'PaymentReceipt';
  amountCents: Scalars['Int']['output'];
  currency: Currency;
  id: Scalars['ID']['output'];
  settledAt: Scalars['DateTime']['output'];
};

export type Query = {
  __typename?: 'Query';
  customer?: Maybe<Customer>;
};


export type QueryCustomerArgs = {
  by: LookupCustomerInput;
};

export type WalletPaymentInput = {
  accountHandle: Scalars['String']['input'];
  provider: Scalars['String']['input'];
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





/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = ResolversObject<{
  BankTransferInput: BankTransferInput;
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  CardPaymentInput: CardPaymentInput;
  Currency: Currency;
  Customer: ResolverTypeWrapper<Customer>;
  DateTime: ResolverTypeWrapper<Scalars['DateTime']['output']>;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  LookupCustomerInput: LookupCustomerInput;
  Mutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  PaymentMethodInput: PaymentMethodInput;
  PaymentReceipt: ResolverTypeWrapper<PaymentReceipt>;
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  WalletPaymentInput: WalletPaymentInput;
}>;

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = ResolversObject<{
  BankTransferInput: BankTransferInput;
  Boolean: Scalars['Boolean']['output'];
  CardPaymentInput: CardPaymentInput;
  Customer: Customer;
  DateTime: Scalars['DateTime']['output'];
  ID: Scalars['ID']['output'];
  Int: Scalars['Int']['output'];
  LookupCustomerInput: LookupCustomerInput;
  Mutation: Record<PropertyKey, never>;
  PaymentMethodInput: PaymentMethodInput;
  PaymentReceipt: PaymentReceipt;
  Query: Record<PropertyKey, never>;
  String: Scalars['String']['output'];
  WalletPaymentInput: WalletPaymentInput;
}>;

export type CustomerResolvers<ContextType = BillingContext, ParentType extends ResolversParentTypes['Customer'] = ResolversParentTypes['Customer']> = ResolversObject<{
  email?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export interface DateTimeScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['DateTime'], any> {
  name: 'DateTime';
}

export type MutationResolvers<ContextType = BillingContext, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = ResolversObject<{
  chargeCustomer?: Resolver<ResolversTypes['PaymentReceipt'], ParentType, ContextType, RequireFields<MutationChargeCustomerArgs, 'amountCents' | 'currency' | 'customer' | 'method'>>;
}>;

export type PaymentReceiptResolvers<ContextType = BillingContext, ParentType extends ResolversParentTypes['PaymentReceipt'] = ResolversParentTypes['PaymentReceipt']> = ResolversObject<{
  amountCents?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  currency?: Resolver<ResolversTypes['Currency'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  settledAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
}>;

export type QueryResolvers<ContextType = BillingContext, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = ResolversObject<{
  customer?: Resolver<Maybe<ResolversTypes['Customer']>, ParentType, ContextType, RequireFields<QueryCustomerArgs, 'by'>>;
}>;

export type Resolvers<ContextType = BillingContext> = ResolversObject<{
  Customer?: CustomerResolvers<ContextType>;
  DateTime?: GraphQLScalarType;
  Mutation?: MutationResolvers<ContextType>;
  PaymentReceipt?: PaymentReceiptResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
}>;

