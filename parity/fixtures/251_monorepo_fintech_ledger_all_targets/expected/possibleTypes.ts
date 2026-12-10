/* Fintech Ledger Monorepo */
export interface PossibleTypesResultData {
  possibleTypes: {
    [key: string]: string[]
  }
}
const result: PossibleTypesResultData = {
  "possibleTypes": {
    "Entry": [
      "Fee",
      "Transfer"
    ],
    "LedgerItem": [
      "Fee",
      "Transfer"
    ]
  }
};
export default result;
