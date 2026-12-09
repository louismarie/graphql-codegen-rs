export interface PossibleTypesResultData {
  possibleTypes: {
    [key: string]: string[]
  }
}
const result: PossibleTypesResultData = {
  "possibleTypes": {
    "Commentable": [
      "Issue",
      "PullRequest"
    ],
    "Node": [
      "Issue",
      "PullRequest",
      "User"
    ],
    "SearchHit": [
      "Issue",
      "PullRequest",
      "User"
    ]
  }
};
export default result;
