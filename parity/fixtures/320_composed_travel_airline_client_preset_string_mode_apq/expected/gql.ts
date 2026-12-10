/* eslint-disable */
import * as types from './graphql';



/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  query FetchTraveler($id: UUID!) {\n    traveler(id: $id) {\n      id\n      fullName\n      passportCountry\n      milesBalance\n    }\n  }\n": typeof types.FetchTravelerDocument,
    "\n  fragment FlightSegmentDetails on FlightSegment {\n    confirmationCode\n    carrierCode\n    flightNumber\n    origin\n    destination\n    cabin\n    totalWithTaxesCents\n  }\n": typeof types.FlightSegmentDetailsFragmentDoc,
    "\n  query LoadItinerary($id: UUID!) {\n    itinerary(id: $id) {\n      id\n      traveler { id fullName milesBalance }\n      segments {\n        confirmationCode\n        startsAt\n        ... on FlightSegment { ...FlightSegmentDetails }\n        ... on HotelStay { propertyName nights city }\n      }\n    }\n  }\n": typeof types.LoadItineraryDocument,
};
const documents: Documents = {
    "\n  query FetchTraveler($id: UUID!) {\n    traveler(id: $id) {\n      id\n      fullName\n      passportCountry\n      milesBalance\n    }\n  }\n": types.FetchTravelerDocument,
    "\n  fragment FlightSegmentDetails on FlightSegment {\n    confirmationCode\n    carrierCode\n    flightNumber\n    origin\n    destination\n    cabin\n    totalWithTaxesCents\n  }\n": types.FlightSegmentDetailsFragmentDoc,
    "\n  query LoadItinerary($id: UUID!) {\n    itinerary(id: $id) {\n      id\n      traveler { id fullName milesBalance }\n      segments {\n        confirmationCode\n        startsAt\n        ... on FlightSegment { ...FlightSegmentDetails }\n        ... on HotelStay { propertyName nights city }\n      }\n    }\n  }\n": types.LoadItineraryDocument,
};

/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query FetchTraveler($id: UUID!) {\n    traveler(id: $id) {\n      id\n      fullName\n      passportCountry\n      milesBalance\n    }\n  }\n"): typeof import('./graphql').FetchTravelerDocument;
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment FlightSegmentDetails on FlightSegment {\n    confirmationCode\n    carrierCode\n    flightNumber\n    origin\n    destination\n    cabin\n    totalWithTaxesCents\n  }\n"): typeof import('./graphql').FlightSegmentDetailsFragmentDoc;
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query LoadItinerary($id: UUID!) {\n    itinerary(id: $id) {\n      id\n      traveler { id fullName milesBalance }\n      segments {\n        confirmationCode\n        startsAt\n        ... on FlightSegment { ...FlightSegmentDetails }\n        ... on HotelStay { propertyName nights city }\n      }\n    }\n  }\n"): typeof import('./graphql').LoadItineraryDocument;


export function gql(source: string) {
  return (documents as any)[source] ?? {};
}
