export interface PossibleTypesResultData {
  possibleTypes: {
    [key: string]: string[]
  }
}
const result: PossibleTypesResultData = {
  "possibleTypes": {
    "PlatformFeedItem": [
      "IncidentNotice",
      "ServiceCluster"
    ],
    "PlatformNode": [
      "ServiceCluster"
    ]
  }
};
export default result;
