export interface PossibleTypesResultData {
  possibleTypes: {
    [key: string]: string[]
  }
}
const result: PossibleTypesResultData = {
  "possibleTypes": {
    "AccountNode": [
      "User"
    ],
    "FulfillmentTarget": [
      "Product",
      "Review"
    ]
  }
};
export default result;
