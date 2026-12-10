export interface PossibleTypesResultData {
  possibleTypes: {
    [key: string]: string[]
  }
}
const result: PossibleTypesResultData = {
  "possibleTypes": {
    "CatalogSearchHit": [
      "BundleHit",
      "DeepAnalyticsHit",
      "Product"
    ],
    "Node": [
      "Product",
      "Review"
    ]
  }
};
export default result;
