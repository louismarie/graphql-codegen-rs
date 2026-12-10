import { gql } from '../gql';

export const FlightSegmentFrag = gql(/* GraphQL */ `
  fragment FlightSegmentDetails on FlightSegment {
    confirmationCode
    carrierCode
    flightNumber
    origin
    destination
    cabin
    totalWithTaxesCents
  }
`);

export const LoadItinerary = gql(/* GraphQL */ `
  query LoadItinerary($id: UUID!) {
    itinerary(id: $id) {
      id
      traveler { id fullName milesBalance }
      segments {
        confirmationCode
        startsAt
        ... on FlightSegment { ...FlightSegmentDetails }
        ... on HotelStay { propertyName nights city }
      }
    }
  }
`);
