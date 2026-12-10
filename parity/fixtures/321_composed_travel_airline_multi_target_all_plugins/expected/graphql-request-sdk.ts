import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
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

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    LookupFlight(variables: LookupFlightQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: LookupFlightQuery; errors?: GraphQLError[]; extensions?: any; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<LookupFlightQuery>(LookupFlightDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'LookupFlight', 'query', variables);
    },
    LookupHotel(variables: LookupHotelQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: LookupHotelQuery; errors?: GraphQLError[]; extensions?: any; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<LookupHotelQuery>(LookupHotelDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'LookupHotel', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;