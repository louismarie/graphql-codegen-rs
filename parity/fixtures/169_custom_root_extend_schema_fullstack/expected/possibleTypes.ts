export interface PossibleTypesResultData {
  possibleTypes: {
    [key: string]: string[]
  }
}
const result: PossibleTypesResultData = {
  "possibleTypes": {
    "Event": [
      "AlertEvent",
      "MetricEvent"
    ]
  }
};
export default result;
