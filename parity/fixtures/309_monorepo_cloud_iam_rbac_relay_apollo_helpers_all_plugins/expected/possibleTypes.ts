export interface PossibleTypesResultData {
  possibleTypes: {
    [key: string]: string[]
  }
}
const result: PossibleTypesResultData = {
  "possibleTypes": {
    "Principal": [
      "HumanUser",
      "ServiceAccount"
    ]
  }
};
export default result;
