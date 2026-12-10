/* eslint-disable */
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AuthorBadgeFragment = { id: string, handle: string, avatarUrl: string | null } & { ' $fragmentName'?: 'AuthorBadgeFragment' };

export type BookCardFragment = { id: string, title: string, pages: number, author: { ' $fragmentRefs'?: { 'AuthorBadgeFragment': AuthorBadgeFragment } } } & { ' $fragmentName'?: 'BookCardFragment' };

export type SearchCatalogQueryVariables = Exact<{
  q: string;
}>;


export type SearchCatalogQuery = { catalog: Array<
    | (
      { __typename: 'Author' }
      & { ' $fragmentRefs'?: { 'AuthorBadgeFragment': AuthorBadgeFragment } }
    )
    | (
      { __typename: 'Book' }
      & { ' $fragmentRefs'?: { 'BookCardFragment': BookCardFragment } }
    )
  > };

export type RenameBookMutationVariables = Exact<{
  id: string | number;
  title: string;
}>;


export type RenameBookMutation = { renameBook: { ' $fragmentRefs'?: { 'BookCardFragment': BookCardFragment } } };

export const AuthorBadgeFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AuthorBadge"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Author"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"handle"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}}]} as unknown as DocumentNode<AuthorBadgeFragment, unknown>;
export const BookCardFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BookCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Book"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"pages"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AuthorBadge"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AuthorBadge"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Author"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"handle"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}}]} as unknown as DocumentNode<BookCardFragment, unknown>;
export const SearchCatalogDocument = {"__meta__":{"documentId":"sha256:a903b593386e4ffc03082e90bae939890aac863a3ce2cad127109bf072b66ec3"}} as unknown as DocumentNode<SearchCatalogQuery, SearchCatalogQueryVariables>;
export const RenameBookDocument = {"__meta__":{"documentId":"sha256:c2371340bf2978af761024e38939b64f847cba71add6cc6950fb77a3d192098b"}} as unknown as DocumentNode<RenameBookMutation, RenameBookMutationVariables>;