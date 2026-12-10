import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type BookableSegmentKeySpecifier = ('confirmationCode' | 'startsAt' | BookableSegmentKeySpecifier)[];
export type BookableSegmentFieldPolicy = {
	confirmationCode?: FieldPolicy<any> | FieldReadFunction<any>,
	startsAt?: FieldPolicy<any> | FieldReadFunction<any>
};
export type FlightSegmentKeySpecifier = ('baseFareCents' | 'cabin' | 'carrierCode' | 'confirmationCode' | 'destination' | 'flightNumber' | 'origin' | 'startsAt' | 'totalWithTaxesCents' | FlightSegmentKeySpecifier)[];
export type FlightSegmentFieldPolicy = {
	baseFareCents?: FieldPolicy<any> | FieldReadFunction<any>,
	cabin?: FieldPolicy<any> | FieldReadFunction<any>,
	carrierCode?: FieldPolicy<any> | FieldReadFunction<any>,
	confirmationCode?: FieldPolicy<any> | FieldReadFunction<any>,
	destination?: FieldPolicy<any> | FieldReadFunction<any>,
	flightNumber?: FieldPolicy<any> | FieldReadFunction<any>,
	origin?: FieldPolicy<any> | FieldReadFunction<any>,
	startsAt?: FieldPolicy<any> | FieldReadFunction<any>,
	totalWithTaxesCents?: FieldPolicy<any> | FieldReadFunction<any>
};
export type HotelStayKeySpecifier = ('city' | 'confirmationCode' | 'nights' | 'propertyName' | 'startsAt' | HotelStayKeySpecifier)[];
export type HotelStayFieldPolicy = {
	city?: FieldPolicy<any> | FieldReadFunction<any>,
	confirmationCode?: FieldPolicy<any> | FieldReadFunction<any>,
	nights?: FieldPolicy<any> | FieldReadFunction<any>,
	propertyName?: FieldPolicy<any> | FieldReadFunction<any>,
	startsAt?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ItineraryKeySpecifier = ('id' | 'segments' | 'traveler' | ItineraryKeySpecifier)[];
export type ItineraryFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	segments?: FieldPolicy<any> | FieldReadFunction<any>,
	traveler?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('flight' | 'hotelStay' | 'itinerary' | 'traveler' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	flight?: FieldPolicy<any> | FieldReadFunction<any>,
	hotelStay?: FieldPolicy<any> | FieldReadFunction<any>,
	itinerary?: FieldPolicy<any> | FieldReadFunction<any>,
	traveler?: FieldPolicy<any> | FieldReadFunction<any>
};
export type TravelerKeySpecifier = ('fullName' | 'id' | 'itineraries' | 'milesBalance' | 'passportCountry' | TravelerKeySpecifier)[];
export type TravelerFieldPolicy = {
	fullName?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	itineraries?: FieldPolicy<any> | FieldReadFunction<any>,
	milesBalance?: FieldPolicy<any> | FieldReadFunction<any>,
	passportCountry?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	BookableSegment: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | BookableSegmentKeySpecifier | (() => undefined | BookableSegmentKeySpecifier),
		fields?: BookableSegmentFieldPolicy,
	},
	FlightSegment: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | FlightSegmentKeySpecifier | (() => undefined | FlightSegmentKeySpecifier),
		fields?: FlightSegmentFieldPolicy,
	},
	HotelStay: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | HotelStayKeySpecifier | (() => undefined | HotelStayKeySpecifier),
		fields?: HotelStayFieldPolicy,
	},
	Itinerary: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ItineraryKeySpecifier | (() => undefined | ItineraryKeySpecifier),
		fields?: ItineraryFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	Traveler: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | TravelerKeySpecifier | (() => undefined | TravelerKeySpecifier),
		fields?: TravelerFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;