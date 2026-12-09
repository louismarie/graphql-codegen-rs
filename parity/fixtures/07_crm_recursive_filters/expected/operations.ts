/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type ContactFilter = {
  and?: Array<ContactFilter> | null | undefined;
  emailDomain?: string | null | undefined;
  not?: ContactFilter | null | undefined;
  optedIn?: boolean | null | undefined;
  or?: Array<ContactFilter> | null | undefined;
};

export type SearchContactsQueryVariables = Exact<{
  filter?: ContactFilter | null | undefined;
  ids?: Array<string | number> | string | number | null | undefined;
}>;


export type SearchContactsQuery = { matching: Array<{ id: string, email: string | null }>, optedIn: Array<{ id: string, optedIn: boolean }> };
