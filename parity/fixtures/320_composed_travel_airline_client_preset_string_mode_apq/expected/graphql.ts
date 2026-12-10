/* eslint-disable */
import type { DocumentTypeDecoration } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type CabinClass =
  | 'BUSINESS'
  | 'ECONOMY'
  | 'FIRST'
  | 'PREMIUM_ECONOMY';

export type FetchTravelerQueryVariables = Exact<{
  id: string;
}>;


export type FetchTravelerQuery = { traveler: { id: string, fullName: string, passportCountry: string, milesBalance: number } | null };

export type FlightSegmentDetailsFragment = { confirmationCode: string, carrierCode: string, flightNumber: string, origin: string, destination: string, cabin: CabinClass, totalWithTaxesCents: number } & { ' $fragmentName'?: 'FlightSegmentDetailsFragment' };

export type LoadItineraryQueryVariables = Exact<{
  id: string;
}>;


export type LoadItineraryQuery = { itinerary: { id: string, traveler: { id: string, fullName: string, milesBalance: number }, segments: Array<
      | (
        { confirmationCode: string, startsAt: string }
        & { ' $fragmentRefs'?: { 'FlightSegmentDetailsFragment': FlightSegmentDetailsFragment } }
      )
      | { propertyName: string, nights: number, city: string, confirmationCode: string, startsAt: string }
    > } | null };

export class TypedDocumentString<TResult, TVariables>
  extends String
  implements DocumentTypeDecoration<TResult, TVariables>
{
  __apiType?: NonNullable<DocumentTypeDecoration<TResult, TVariables>['__apiType']>;
  private value: string;
  public __meta__?: Record<string, any> | undefined;

  constructor(value: string, __meta__?: Record<string, any> | undefined) {
    super(value);
    this.value = value;
    this.__meta__ = __meta__;
  }

  override toString(): string & DocumentTypeDecoration<TResult, TVariables> {
    return this.value;
  }
}
export const FlightSegmentDetailsFragmentDoc = new TypedDocumentString(`
    fragment FlightSegmentDetails on FlightSegment {
  confirmationCode
  carrierCode
  flightNumber
  origin
  destination
  cabin
  totalWithTaxesCents
}
    `, {"fragmentName":"FlightSegmentDetails"}) as unknown as TypedDocumentString<FlightSegmentDetailsFragment, unknown>;
export const FetchTravelerDocument = {"__meta__":{"hash":"sha256:66e9997a1b60fd81cdb1e98b8943bfacf2342e004b907c51733667bb6503afb3"}} as unknown as TypedDocumentString<FetchTravelerQuery, FetchTravelerQueryVariables>;
export const LoadItineraryDocument = {"__meta__":{"hash":"sha256:dbe13fc7173254e64daf7b32e792352a656554a3b7c0f2cf5a2e3975b73c1f7e"}} as unknown as TypedDocumentString<LoadItineraryQuery, LoadItineraryQueryVariables>;