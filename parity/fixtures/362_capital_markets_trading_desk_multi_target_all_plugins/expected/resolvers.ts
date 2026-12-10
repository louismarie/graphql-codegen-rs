import type { GraphQLResolveInfo, GraphQLScalarType, GraphQLScalarTypeConfig } from 'graphql';
import type { FillModel } from './models';
import type { DeskCtx } from './context';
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
  Decimal: { input: string; output: string; }
  Timestamp: { input: string; output: Date; }
};

export type FillConnection = {
  __typename?: 'FillConnection';
  edges: Array<FillEdge>;
  nodes: Array<TradeFill>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type FillEdge = {
  __typename?: 'FillEdge';
  cursor: Scalars['String']['output'];
  node: TradeFill;
};

export type Mutation = {
  __typename?: 'Mutation';
  submitOrder: TradeFill;
};


export type MutationSubmitOrderArgs = {
  pricing: OrderPriceInput;
  quantity: Scalars['Decimal']['input'];
  side: Side;
  symbol: Scalars['String']['input'];
};

export type OrderPriceInput =
  { limitPrice: Scalars['Decimal']['input']; marketOrder?: never; stopTrigger?: never; }
  |  { limitPrice?: never; marketOrder: Scalars['Boolean']['input']; stopTrigger?: never; }
  |  { limitPrice?: never; marketOrder?: never; stopTrigger: Scalars['Decimal']['input']; };

export type PageInfo = {
  __typename?: 'PageInfo';
  endCursor?: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
};

export type Query = {
  __typename?: 'Query';
  fill?: Maybe<TradeFill>;
  fills: FillConnection;
};


export type QueryFillArgs = {
  id: Scalars['ID']['input'];
};


export type QueryFillsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  symbol: Scalars['String']['input'];
};

export enum Side {
  Buy = 'BUY',
  Sell = 'SELL'
}

export type Subscription = {
  __typename?: 'Subscription';
  tape: TradeFill;
};


export type SubscriptionTapeArgs = {
  symbol: Scalars['String']['input'];
};

export type TradeFill = {
  __typename?: 'TradeFill';
  executedAt: Scalars['Timestamp']['output'];
  fillPrice: Scalars['Decimal']['output'];
  id: Scalars['ID']['output'];
  quantity: Scalars['Decimal']['output'];
  side: Side;
  symbol: Scalars['String']['output'];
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
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  Decimal: ResolverTypeWrapper<Scalars['Decimal']['output']>;
  FillConnection: ResolverTypeWrapper<Omit<FillConnection, 'edges' | 'nodes'> & { edges: Array<ResolversTypes['FillEdge']>, nodes: Array<ResolversTypes['TradeFill']> }>;
  FillEdge: ResolverTypeWrapper<Omit<FillEdge, 'node'> & { node: ResolversTypes['TradeFill'] }>;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  Mutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  OrderPriceInput: OrderPriceInput;
  PageInfo: ResolverTypeWrapper<PageInfo>;
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  Side: Side;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  Subscription: ResolverTypeWrapper<Record<PropertyKey, never>>;
  Timestamp: ResolverTypeWrapper<Scalars['Timestamp']['output']>;
  TradeFill: ResolverTypeWrapper<FillModel>;
}>;

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = ResolversObject<{
  Boolean: Scalars['Boolean']['output'];
  Decimal: Scalars['Decimal']['output'];
  FillConnection: Omit<FillConnection, 'edges' | 'nodes'> & { edges: Array<ResolversParentTypes['FillEdge']>, nodes: Array<ResolversParentTypes['TradeFill']> };
  FillEdge: Omit<FillEdge, 'node'> & { node: ResolversParentTypes['TradeFill'] };
  ID: Scalars['ID']['output'];
  Int: Scalars['Int']['output'];
  Mutation: Record<PropertyKey, never>;
  OrderPriceInput: OrderPriceInput;
  PageInfo: PageInfo;
  Query: Record<PropertyKey, never>;
  String: Scalars['String']['output'];
  Subscription: Record<PropertyKey, never>;
  Timestamp: Scalars['Timestamp']['output'];
  TradeFill: FillModel;
}>;

export type CostDirectiveArgs = {
  weight: Scalars['String']['input'];
};

export type CostDirectiveResolver<Result, Parent, ContextType = DeskCtx, Args = CostDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type ListSizeDirectiveArgs = {
  assumedSize?: Maybe<Scalars['Int']['input']>;
  requireOneSlicingArgument?: Maybe<Scalars['Boolean']['input']>;
  sizedFields?: Maybe<Array<Scalars['String']['input']>>;
  slicingArgumentDefaultValue?: Maybe<Scalars['Int']['input']>;
  slicingArguments?: Maybe<Array<Scalars['String']['input']>>;
};

export type ListSizeDirectiveResolver<Result, Parent, ContextType = DeskCtx, Args = ListSizeDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export interface DecimalScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['Decimal'], any> {
  name: 'Decimal';
}

export type FillConnectionResolvers<ContextType = DeskCtx, ParentType extends ResolversParentTypes['FillConnection'] = ResolversParentTypes['FillConnection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['FillEdge']>, ParentType, ContextType>;
  nodes?: Resolver<Array<ResolversTypes['TradeFill']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type FillEdgeResolvers<ContextType = DeskCtx, ParentType extends ResolversParentTypes['FillEdge'] = ResolversParentTypes['FillEdge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['TradeFill'], ParentType, ContextType>;
}>;

export type MutationResolvers<ContextType = DeskCtx, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = ResolversObject<{
  submitOrder?: Resolver<ResolversTypes['TradeFill'], ParentType, ContextType, RequireFields<MutationSubmitOrderArgs, 'pricing' | 'quantity' | 'side' | 'symbol'>>;
}>;

export type PageInfoResolvers<ContextType = DeskCtx, ParentType extends ResolversParentTypes['PageInfo'] = ResolversParentTypes['PageInfo']> = ResolversObject<{
  endCursor?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  hasNextPage?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
}>;

export type QueryResolvers<ContextType = DeskCtx, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = ResolversObject<{
  fill?: Resolver<Maybe<ResolversTypes['TradeFill']>, ParentType, ContextType, RequireFields<QueryFillArgs, 'id'>>;
  fills?: Resolver<ResolversTypes['FillConnection'], ParentType, ContextType, RequireFields<QueryFillsArgs, 'symbol'>>;
}>;

export type SubscriptionResolvers<ContextType = DeskCtx, ParentType extends ResolversParentTypes['Subscription'] = ResolversParentTypes['Subscription']> = ResolversObject<{
  tape?: SubscriptionResolver<ResolversTypes['TradeFill'], "tape", ParentType, ContextType, RequireFields<SubscriptionTapeArgs, 'symbol'>>;
}>;

export interface TimestampScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['Timestamp'], any> {
  name: 'Timestamp';
}

export type TradeFillResolvers<ContextType = DeskCtx, ParentType extends ResolversParentTypes['TradeFill'] = ResolversParentTypes['TradeFill']> = ResolversObject<{
  executedAt?: Resolver<ResolversTypes['Timestamp'], ParentType, ContextType>;
  fillPrice?: Resolver<ResolversTypes['Decimal'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  quantity?: Resolver<ResolversTypes['Decimal'], ParentType, ContextType>;
  side?: Resolver<ResolversTypes['Side'], ParentType, ContextType>;
  symbol?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type Resolvers<ContextType = DeskCtx> = ResolversObject<{
  Decimal?: GraphQLScalarType;
  FillConnection?: FillConnectionResolvers<ContextType>;
  FillEdge?: FillEdgeResolvers<ContextType>;
  Mutation?: MutationResolvers<ContextType>;
  PageInfo?: PageInfoResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  Subscription?: SubscriptionResolvers<ContextType>;
  Timestamp?: GraphQLScalarType;
  TradeFill?: TradeFillResolvers<ContextType>;
}>;

export type DirectiveResolvers<ContextType = DeskCtx> = ResolversObject<{
  cost?: CostDirectiveResolver<any, any, ContextType>;
  listSize?: ListSizeDirectiveResolver<any, any, ContextType>;
}>;
