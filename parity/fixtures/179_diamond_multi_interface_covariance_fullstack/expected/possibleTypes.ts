export interface PossibleTypesResultData {
  possibleTypes: {
    [key: string]: string[]
  }
}
const result: PossibleTypesResultData = {
  "possibleTypes": {
    "NamedNode": [
      "Article",
      "Author",
      "Video"
    ],
    "Node": [
      "Article",
      "Author",
      "Video"
    ],
    "Publishable": [
      "Article",
      "Video"
    ],
    "Timestamped": [
      "Article",
      "Video"
    ]
  }
};
export default result;
