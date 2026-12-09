/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type LocalizedMenusQueryVariables = Exact<{
  secondaryLocale?: string;
}>;


export type LocalizedMenusQuery = { storefrontName: string, primary: { title: string, links: Array<{ label: string, href: string }> }, secondary: { title: string } };
