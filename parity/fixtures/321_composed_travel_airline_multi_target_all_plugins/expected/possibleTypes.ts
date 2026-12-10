export interface PossibleTypesResultData {
  possibleTypes: {
    [key: string]: string[]
  }
}
const result: PossibleTypesResultData = {
  "possibleTypes": {
    "BookableSegment": [
      "FlightSegment",
      "HotelStay"
    ]
  }
};
export default result;
