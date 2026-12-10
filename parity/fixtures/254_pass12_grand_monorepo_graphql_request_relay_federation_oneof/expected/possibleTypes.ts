/* Pass 12 Grand Monorepo Showcase */
export interface PossibleTypesResultData {
  possibleTypes: {
    [key: string]: string[]
  }
}
const result: PossibleTypesResultData = {
  "possibleTypes": {
    "Node": [
      "Deployment",
      "Incident"
    ],
    "TimelineEvent": [
      "Deployment",
      "Incident"
    ]
  }
};
export default result;
