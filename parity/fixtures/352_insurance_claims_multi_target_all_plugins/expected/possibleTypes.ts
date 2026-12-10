export interface PossibleTypesResultData {
  possibleTypes: {
    [key: string]: string[]
  }
}
const result: PossibleTypesResultData = {
  "possibleTypes": {
    "CoveredPolicy": [
      "AutoPolicy",
      "PropertyPolicy"
    ],
    "PolicyDocument": [
      "AutoPolicy",
      "PropertyPolicy"
    ]
  }
};
export default result;
