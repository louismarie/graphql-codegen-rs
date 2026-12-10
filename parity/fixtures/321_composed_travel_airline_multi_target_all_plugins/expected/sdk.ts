/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type CabinClass =
  | 'BUSINESS'
  | 'ECONOMY'
  | 'FIRST'
  | 'PREMIUM_ECONOMY';

export type LookupFlightQueryVariables = Exact<{
  code: string;
}>;


export type LookupFlightQuery = { flight: { confirmationCode: string, carrierCode: string, flightNumber: string, cabin: CabinClass, baseFareCents: number, totalWithTaxesCents: number } | null };

export type LookupHotelQueryVariables = Exact<{
  code: string;
}>;


export type LookupHotelQuery = { hotelStay: { confirmationCode: string, propertyName: string, nights: number, city: string } | null };


export const LookupFlightDocument = `
    query LookupFlight($code: String!) {
  flight(confirmationCode: $code) {
    confirmationCode
    carrierCode
    flightNumber
    cabin
    baseFareCents
    totalWithTaxesCents
  }
}
    `;
export const LookupHotelDocument = `
    query LookupHotel($code: String!) {
  hotelStay(confirmationCode: $code) {
    confirmationCode
    propertyName
    nights
    city
  }
}
    `;
export type Requester<C = {}> = <R, V>(doc: string, vars?: V, options?: C) => Promise<R> | AsyncIterable<R>
export function getSdk<C>(requester: Requester<C>) {
  return {
    LookupFlight(variables: LookupFlightQueryVariables, options?: C): Promise<LookupFlightQuery> {
      return requester<LookupFlightQuery, LookupFlightQueryVariables>(LookupFlightDocument, variables, options) as Promise<LookupFlightQuery>;
    },
    LookupHotel(variables: LookupHotelQueryVariables, options?: C): Promise<LookupHotelQuery> {
      return requester<LookupHotelQuery, LookupHotelQueryVariables>(LookupHotelDocument, variables, options) as Promise<LookupHotelQuery>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;