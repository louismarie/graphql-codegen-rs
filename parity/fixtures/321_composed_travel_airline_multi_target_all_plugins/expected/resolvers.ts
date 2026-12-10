import type { GraphQLResolveInfo, GraphQLScalarType, GraphQLScalarTypeConfig } from 'graphql';
import type { TravelContext } from './context';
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
  UUID: { input: string; output: string; }
};

export type BookableSegment = {
  confirmationCode: Scalars['String']['output'];
  startsAt: Scalars['DateTime']['output'];
};

export enum CabinClass {
  Business = 'BUSINESS',
  Economy = 'ECONOMY',
  First = 'FIRST',
  PremiumEconomy = 'PREMIUM_ECONOMY'
}

export type FlightSegment = BookableSegment & {
  __typename?: 'FlightSegment';
  baseFareCents: Scalars['Int']['output'];
  cabin: CabinClass;
  carrierCode: Scalars['String']['output'];
  confirmationCode: Scalars['String']['output'];
  destination: Scalars['String']['output'];
  flightNumber: Scalars['String']['output'];
  origin: Scalars['String']['output'];
  startsAt: Scalars['DateTime']['output'];
  totalWithTaxesCents: Scalars['Int']['output'];
};

export type HotelStay = BookableSegment & {
  __typename?: 'HotelStay';
  city: Scalars['String']['output'];
  confirmationCode: Scalars['String']['output'];
  nights: Scalars['Int']['output'];
  propertyName: Scalars['String']['output'];
  startsAt: Scalars['DateTime']['output'];
};

export type Itinerary = {
  __typename?: 'Itinerary';
  id: Scalars['UUID']['output'];
  segments: Array<BookableSegment>;
  traveler: Traveler;
};

export type Query = {
  __typename?: 'Query';
  flight?: Maybe<FlightSegment>;
  hotelStay?: Maybe<HotelStay>;
  itinerary?: Maybe<Itinerary>;
  traveler?: Maybe<Traveler>;
};


export type QueryFlightArgs = {
  confirmationCode: Scalars['String']['input'];
};


export type QueryHotelStayArgs = {
  confirmationCode: Scalars['String']['input'];
};


export type QueryItineraryArgs = {
  id: Scalars['UUID']['input'];
};


export type QueryTravelerArgs = {
  id: Scalars['UUID']['input'];
};

export type Traveler = {
  __typename?: 'Traveler';
  fullName: Scalars['String']['output'];
  id: Scalars['UUID']['output'];
  itineraries: Array<Itinerary>;
  milesBalance: Scalars['Int']['output'];
  passportCountry: Scalars['String']['output'];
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
  BookableSegment:
    | ( FlightSegment )
    | ( HotelStay )
  ;
}>;

/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = ResolversObject<{
  BookableSegment: ResolverTypeWrapper<ResolversInterfaceTypes<ResolversTypes>['BookableSegment']>;
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  CabinClass: CabinClass;
  DateTime: ResolverTypeWrapper<Scalars['DateTime']['output']>;
  FlightSegment: ResolverTypeWrapper<FlightSegment>;
  HotelStay: ResolverTypeWrapper<HotelStay>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  Itinerary: ResolverTypeWrapper<Omit<Itinerary, 'segments' | 'traveler'> & { segments: Array<ResolversTypes['BookableSegment']>, traveler: ResolversTypes['Traveler'] }>;
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  Traveler: ResolverTypeWrapper<Omit<Traveler, 'itineraries'> & { itineraries: Array<ResolversTypes['Itinerary']> }>;
  UUID: ResolverTypeWrapper<Scalars['UUID']['output']>;
}>;

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = ResolversObject<{
  BookableSegment: ResolversInterfaceTypes<ResolversParentTypes>['BookableSegment'];
  Boolean: Scalars['Boolean']['output'];
  DateTime: Scalars['DateTime']['output'];
  FlightSegment: FlightSegment;
  HotelStay: HotelStay;
  Int: Scalars['Int']['output'];
  Itinerary: Omit<Itinerary, 'segments' | 'traveler'> & { segments: Array<ResolversParentTypes['BookableSegment']>, traveler: ResolversParentTypes['Traveler'] };
  Query: Record<PropertyKey, never>;
  String: Scalars['String']['output'];
  Traveler: Omit<Traveler, 'itineraries'> & { itineraries: Array<ResolversParentTypes['Itinerary']> };
  UUID: Scalars['UUID']['output'];
}>;

export type BookableSegmentResolvers<ContextType = TravelContext, ParentType extends ResolversParentTypes['BookableSegment'] = ResolversParentTypes['BookableSegment']> = ResolversObject<{
  __resolveType: TypeResolveFn<'FlightSegment' | 'HotelStay', ParentType, ContextType>;
}>;

export interface DateTimeScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['DateTime'], any> {
  name: 'DateTime';
}

export type FlightSegmentResolvers<ContextType = TravelContext, ParentType extends ResolversParentTypes['FlightSegment'] = ResolversParentTypes['FlightSegment']> = ResolversObject<{
  baseFareCents?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  cabin?: Resolver<ResolversTypes['CabinClass'], ParentType, ContextType>;
  carrierCode?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  confirmationCode?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  destination?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  flightNumber?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  origin?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  startsAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  totalWithTaxesCents?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type HotelStayResolvers<ContextType = TravelContext, ParentType extends ResolversParentTypes['HotelStay'] = ResolversParentTypes['HotelStay']> = ResolversObject<{
  city?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  confirmationCode?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  nights?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  propertyName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  startsAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ItineraryResolvers<ContextType = TravelContext, ParentType extends ResolversParentTypes['Itinerary'] = ResolversParentTypes['Itinerary']> = ResolversObject<{
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  segments?: Resolver<Array<ResolversTypes['BookableSegment']>, ParentType, ContextType>;
  traveler?: Resolver<ResolversTypes['Traveler'], ParentType, ContextType>;
}>;

export type QueryResolvers<ContextType = TravelContext, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = ResolversObject<{
  flight?: Resolver<Maybe<ResolversTypes['FlightSegment']>, ParentType, ContextType, RequireFields<QueryFlightArgs, 'confirmationCode'>>;
  hotelStay?: Resolver<Maybe<ResolversTypes['HotelStay']>, ParentType, ContextType, RequireFields<QueryHotelStayArgs, 'confirmationCode'>>;
  itinerary?: Resolver<Maybe<ResolversTypes['Itinerary']>, ParentType, ContextType, RequireFields<QueryItineraryArgs, 'id'>>;
  traveler?: Resolver<Maybe<ResolversTypes['Traveler']>, ParentType, ContextType, RequireFields<QueryTravelerArgs, 'id'>>;
}>;

export type TravelerResolvers<ContextType = TravelContext, ParentType extends ResolversParentTypes['Traveler'] = ResolversParentTypes['Traveler']> = ResolversObject<{
  fullName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['UUID'], ParentType, ContextType>;
  itineraries?: Resolver<Array<ResolversTypes['Itinerary']>, ParentType, ContextType>;
  milesBalance?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  passportCountry?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export interface UuidScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['UUID'], any> {
  name: 'UUID';
}

export type Resolvers<ContextType = TravelContext> = ResolversObject<{
  BookableSegment?: BookableSegmentResolvers<ContextType>;
  DateTime?: GraphQLScalarType;
  FlightSegment?: FlightSegmentResolvers<ContextType>;
  HotelStay?: HotelStayResolvers<ContextType>;
  Itinerary?: ItineraryResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  Traveler?: TravelerResolvers<ContextType>;
  UUID?: GraphQLScalarType;
}>;

