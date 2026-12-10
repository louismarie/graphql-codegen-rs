export interface PossibleTypesResultData {
  possibleTypes: {
    [key: string]: string[]
  }
}
const result: PossibleTypesResultData = {
  "possibleTypes": {
    "MediaAsset": [
      "Episode",
      "Movie"
    ],
    "Playable": [
      "Episode",
      "Movie"
    ]
  }
};
export default result;
