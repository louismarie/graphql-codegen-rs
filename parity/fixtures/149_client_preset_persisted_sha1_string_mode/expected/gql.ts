/* eslint-disable */
import * as types from './graphql';



/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  fragment ProfileChip on Profile {\n    id\n    displayName\n  }\n": typeof types.ProfileChipFragmentDoc,
    "\n  query GetProfile($id: ID!) {\n    profile(id: $id) {\n      ...ProfileChip\n      bio\n    }\n  }\n": typeof types.GetProfileDocument,
};
const documents: Documents = {
    "\n  fragment ProfileChip on Profile {\n    id\n    displayName\n  }\n": types.ProfileChipFragmentDoc,
    "\n  query GetProfile($id: ID!) {\n    profile(id: $id) {\n      ...ProfileChip\n      bio\n    }\n  }\n": types.GetProfileDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment ProfileChip on Profile {\n    id\n    displayName\n  }\n"): typeof import('./graphql').ProfileChipFragmentDoc;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetProfile($id: ID!) {\n    profile(id: $id) {\n      ...ProfileChip\n      bio\n    }\n  }\n"): typeof import('./graphql').GetProfileDocument;


export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}
