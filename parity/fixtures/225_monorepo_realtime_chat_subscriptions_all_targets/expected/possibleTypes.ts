/* realtime chat monorepo */
export interface PossibleTypesResultData {
  possibleTypes: {
    [key: string]: string[]
  }
}
const result: PossibleTypesResultData = {
  "possibleTypes": {
    "Participant": [
      "BotUser",
      "HumanUser"
    ]
  }
};
export default result;
