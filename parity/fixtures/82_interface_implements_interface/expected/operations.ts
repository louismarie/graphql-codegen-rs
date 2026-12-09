/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
type ResourceFields_Article_Fragment = { id: string, url: string };

type ResourceFields_Video_Fragment = { id: string, url: string };

export type ResourceFieldsFragment =
  | ResourceFields_Article_Fragment
  | ResourceFields_Video_Fragment
;

export type NamedFieldsFragment = { label: string };

export type InspectHierarchyQueryVariables = Exact<{
  id: string | number;
}>;


export type InspectHierarchyQuery = { node:
    | { body: string, id: string, url: string, label: string }
    | { name: string, id: string }
    | { duration: number, id: string, url: string }
   | null, resource:
    | { __typename: 'Article', label: string, body: string, id: string, url: string }
    | { __typename: 'Video', id: string, url: string }
   | null, namedResource: { __typename: 'Article', id: string, url: string, label: string } | null };
