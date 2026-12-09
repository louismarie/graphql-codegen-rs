/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type PreviewRouteQueryVariables = Exact<{
  coordinates: Array<Array<number> | number> | Array<number> | number;
  notes?: Array<Array<string | null | undefined> | string | null | undefined> | Array<string | null | undefined> | string | null | undefined;
}>;


export type PreviewRouteQuery = { previewRoute: { totalKilometers: number, segments: Array<{ kilometers: number, checkpoints: Array<string> }> } };
