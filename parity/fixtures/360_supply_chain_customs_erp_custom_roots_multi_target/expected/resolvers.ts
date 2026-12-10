import type { GraphQLResolveInfo, GraphQLScalarType, GraphQLScalarTypeConfig } from 'graphql';
import type { ShipmentRow } from './models';
import type { ErpCtx } from './context';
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
  WeightKg: { input: number; output: number; }
};

export type ContainerShipment = TrackableCargo & {
  __typename?: 'ContainerShipment';
  destinationPort: Scalars['String']['output'];
  eta: Scalars['DateTime']['output'];
  grossWeight: Scalars['WeightKg']['output'];
  id: Scalars['ID']['output'];
  originPort: Scalars['String']['output'];
  status: CustomsStatus;
};

export enum CustomsStatus {
  Cleared = 'CLEARED',
  Declared = 'DECLARED',
  Held = 'HELD',
  Inspection = 'INSPECTION'
}

export type ErpMutation = {
  __typename?: 'ErpMutation';
  clearCustoms: ContainerShipment;
};


export type ErpMutationClearCustomsArgs = {
  inspectorNote?: InputMaybe<Scalars['String']['input']>;
  shipmentId: Scalars['ID']['input'];
};

export type ErpQuery = {
  __typename?: 'ErpQuery';
  shipment?: Maybe<ContainerShipment>;
  shipments: ShipmentConnection;
};


export type ErpQueryShipmentArgs = {
  lookup: ShipmentLookupInput;
};


export type ErpQueryShipmentsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ErpSubscription = {
  __typename?: 'ErpSubscription';
  customsStatusStream: ContainerShipment;
};


export type ErpSubscriptionCustomsStatusStreamArgs = {
  shipmentId: Scalars['ID']['input'];
};

export type PageInfo = {
  __typename?: 'PageInfo';
  endCursor?: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
};

export type ShipmentConnection = {
  __typename?: 'ShipmentConnection';
  edges: Array<ShipmentEdge>;
  nodes: Array<ContainerShipment>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type ShipmentEdge = {
  __typename?: 'ShipmentEdge';
  cursor: Scalars['String']['output'];
  node: ContainerShipment;
};

export type ShipmentLookupInput =
  { billOfLading: Scalars['String']['input']; containerNumber?: never; }
  |  { billOfLading?: never; containerNumber: Scalars['String']['input']; };

export type TrackableCargo = {
  id: Scalars['ID']['output'];
  originPort: Scalars['String']['output'];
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
  TrackableCargo: ( ShipmentRow );
}>;

/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = ResolversObject<{
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  ContainerShipment: ResolverTypeWrapper<ShipmentRow>;
  CustomsStatus: CustomsStatus;
  DateTime: ResolverTypeWrapper<Scalars['DateTime']['output']>;
  ErpMutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  ErpQuery: ResolverTypeWrapper<Record<PropertyKey, never>>;
  ErpSubscription: ResolverTypeWrapper<Record<PropertyKey, never>>;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  PageInfo: ResolverTypeWrapper<PageInfo>;
  ShipmentConnection: ResolverTypeWrapper<Omit<ShipmentConnection, 'edges' | 'nodes'> & { edges: Array<ResolversTypes['ShipmentEdge']>, nodes: Array<ResolversTypes['ContainerShipment']> }>;
  ShipmentEdge: ResolverTypeWrapper<Omit<ShipmentEdge, 'node'> & { node: ResolversTypes['ContainerShipment'] }>;
  ShipmentLookupInput: ShipmentLookupInput;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  TrackableCargo: ResolverTypeWrapper<ResolversInterfaceTypes<ResolversTypes>['TrackableCargo']>;
  WeightKg: ResolverTypeWrapper<Scalars['WeightKg']['output']>;
}>;

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = ResolversObject<{
  Boolean: Scalars['Boolean']['output'];
  ContainerShipment: ShipmentRow;
  DateTime: Scalars['DateTime']['output'];
  ErpMutation: Record<PropertyKey, never>;
  ErpQuery: Record<PropertyKey, never>;
  ErpSubscription: Record<PropertyKey, never>;
  ID: Scalars['ID']['output'];
  Int: Scalars['Int']['output'];
  PageInfo: PageInfo;
  ShipmentConnection: Omit<ShipmentConnection, 'edges' | 'nodes'> & { edges: Array<ResolversParentTypes['ShipmentEdge']>, nodes: Array<ResolversParentTypes['ContainerShipment']> };
  ShipmentEdge: Omit<ShipmentEdge, 'node'> & { node: ResolversParentTypes['ContainerShipment'] };
  ShipmentLookupInput: ShipmentLookupInput;
  String: Scalars['String']['output'];
  TrackableCargo: ResolversInterfaceTypes<ResolversParentTypes>['TrackableCargo'];
  WeightKg: Scalars['WeightKg']['output'];
}>;

export type CostDirectiveArgs = {
  weight: Scalars['String']['input'];
};

export type CostDirectiveResolver<Result, Parent, ContextType = ErpCtx, Args = CostDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type ListSizeDirectiveArgs = {
  assumedSize?: Maybe<Scalars['Int']['input']>;
  requireOneSlicingArgument?: Maybe<Scalars['Boolean']['input']>;
  sizedFields?: Maybe<Array<Scalars['String']['input']>>;
  slicingArgumentDefaultValue?: Maybe<Scalars['Int']['input']>;
  slicingArguments?: Maybe<Array<Scalars['String']['input']>>;
};

export type ListSizeDirectiveResolver<Result, Parent, ContextType = ErpCtx, Args = ListSizeDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type ContainerShipmentResolvers<ContextType = ErpCtx, ParentType extends ResolversParentTypes['ContainerShipment'] = ResolversParentTypes['ContainerShipment']> = ResolversObject<{
  destinationPort?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  eta?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  grossWeight?: Resolver<ResolversTypes['WeightKg'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  originPort?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['CustomsStatus'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export interface DateTimeScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['DateTime'], any> {
  name: 'DateTime';
}

export type ErpMutationResolvers<ContextType = ErpCtx, ParentType extends ResolversParentTypes['ErpMutation'] = ResolversParentTypes['ErpMutation']> = ResolversObject<{
  clearCustoms?: Resolver<ResolversTypes['ContainerShipment'], ParentType, ContextType, RequireFields<ErpMutationClearCustomsArgs, 'shipmentId'>>;
}>;

export type ErpQueryResolvers<ContextType = ErpCtx, ParentType extends ResolversParentTypes['ErpQuery'] = ResolversParentTypes['ErpQuery']> = ResolversObject<{
  shipment?: Resolver<Maybe<ResolversTypes['ContainerShipment']>, ParentType, ContextType, RequireFields<ErpQueryShipmentArgs, 'lookup'>>;
  shipments?: Resolver<ResolversTypes['ShipmentConnection'], ParentType, ContextType, Partial<ErpQueryShipmentsArgs>>;
}>;

export type ErpSubscriptionResolvers<ContextType = ErpCtx, ParentType extends ResolversParentTypes['ErpSubscription'] = ResolversParentTypes['ErpSubscription']> = ResolversObject<{
  customsStatusStream?: SubscriptionResolver<ResolversTypes['ContainerShipment'], "customsStatusStream", ParentType, ContextType, RequireFields<ErpSubscriptionCustomsStatusStreamArgs, 'shipmentId'>>;
}>;

export type PageInfoResolvers<ContextType = ErpCtx, ParentType extends ResolversParentTypes['PageInfo'] = ResolversParentTypes['PageInfo']> = ResolversObject<{
  endCursor?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  hasNextPage?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
}>;

export type ShipmentConnectionResolvers<ContextType = ErpCtx, ParentType extends ResolversParentTypes['ShipmentConnection'] = ResolversParentTypes['ShipmentConnection']> = ResolversObject<{
  edges?: Resolver<Array<ResolversTypes['ShipmentEdge']>, ParentType, ContextType>;
  nodes?: Resolver<Array<ResolversTypes['ContainerShipment']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type ShipmentEdgeResolvers<ContextType = ErpCtx, ParentType extends ResolversParentTypes['ShipmentEdge'] = ResolversParentTypes['ShipmentEdge']> = ResolversObject<{
  cursor?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  node?: Resolver<ResolversTypes['ContainerShipment'], ParentType, ContextType>;
}>;

export type TrackableCargoResolvers<ContextType = ErpCtx, ParentType extends ResolversParentTypes['TrackableCargo'] = ResolversParentTypes['TrackableCargo']> = ResolversObject<{
  __resolveType: TypeResolveFn<'ContainerShipment', ParentType, ContextType>;
}>;

export interface WeightKgScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['WeightKg'], any> {
  name: 'WeightKg';
}

export type Resolvers<ContextType = ErpCtx> = ResolversObject<{
  ContainerShipment?: ContainerShipmentResolvers<ContextType>;
  DateTime?: GraphQLScalarType;
  ErpMutation?: ErpMutationResolvers<ContextType>;
  ErpQuery?: ErpQueryResolvers<ContextType>;
  ErpSubscription?: ErpSubscriptionResolvers<ContextType>;
  PageInfo?: PageInfoResolvers<ContextType>;
  ShipmentConnection?: ShipmentConnectionResolvers<ContextType>;
  ShipmentEdge?: ShipmentEdgeResolvers<ContextType>;
  TrackableCargo?: TrackableCargoResolvers<ContextType>;
  WeightKg?: GraphQLScalarType;
}>;

export type DirectiveResolvers<ContextType = ErpCtx> = ResolversObject<{
  cost?: CostDirectiveResolver<any, any, ContextType>;
  listSize?: ListSizeDirectiveResolver<any, any, ContextType>;
}>;
