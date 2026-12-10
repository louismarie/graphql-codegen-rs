import { gql } from '@apollo/client';

export const LookupFlight = /*#__PURE__*/ gql`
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
export const LookupHotel = /*#__PURE__*/ gql`
    query LookupHotel($code: String!) {
  hotelStay(confirmationCode: $code) {
    confirmationCode
    propertyName
    nights
    city
  }
}
    `;