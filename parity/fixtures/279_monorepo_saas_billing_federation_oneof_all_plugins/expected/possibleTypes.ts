export interface PossibleTypesResultData {
  possibleTypes: {
    [key: string]: string[]
  }
}
const result: PossibleTypesResultData = {
  "possibleTypes": {
    "Billable": [
      "CreditNote",
      "Invoice"
    ]
  }
};
export default result;
