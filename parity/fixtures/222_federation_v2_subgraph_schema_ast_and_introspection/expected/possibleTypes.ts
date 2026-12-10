/* federation v2 multi-target */
export interface PossibleTypesResultData {
  possibleTypes: {
    [key: string]: string[]
  }
}
const result: PossibleTypesResultData = {
  "possibleTypes": {
    "CatalogHit": [
      "DigitalItem",
      "PhysicalItem"
    ],
    "InventoryItem": [
      "DigitalItem",
      "PhysicalItem"
    ]
  }
};
export default result;
