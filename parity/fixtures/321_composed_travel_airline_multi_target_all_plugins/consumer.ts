import type { StrictTypedTypePolicies } from './apollo-helpers';
import { LookupFlight, LookupHotel } from './document-nodes';
import { namedOperations } from './named-operations';

export const policies: StrictTypedTypePolicies = {
  BookableSegment: { keyFields: ['confirmationCode'] },
  FlightSegment: { keyFields: ['confirmationCode'] },
  HotelStay: { keyFields: ['confirmationCode'] },
  Itinerary: { keyFields: ['id'] },
  Traveler: { keyFields: ['id'] },
};
export const ref = [LookupFlight, LookupHotel, namedOperations.Query.LookupFlight] as const;
