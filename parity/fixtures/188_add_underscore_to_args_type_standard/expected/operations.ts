/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type FetchArticleQueryVariables = Exact<{
  id: string | number;
  q: string;
}>;


export type FetchArticleQuery = { article: { id: string, title: string, highlights: Array<string>, comments: Array<string> } | null };
