/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type SurveyResponseDetailQueryVariables = Exact<{
  id: string | number;
}>;


export type SurveyResponseDetailQuery = { surveyResponse: { optionalComments: Array<string | null> | null, submittedComments: Array<string> | null, editableTags: Array<string | null>, selectedTags: Array<string>, scoreGrid: Array<Array<number>>, annotationGrid: Array<Array<string | null> | null> | null } | null };
