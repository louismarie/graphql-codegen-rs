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
    "fragment PostBody on Post {\n  body\n}\n\nquery ReadPost($id: ID!) {\n  post(id: $id) {\n    id\n    title\n    ...PostBody @defer(label: \"postBody\")\n    comments @stream(initialCount: 5, label: \"comments\") {\n      id\n      text\n    }\n  }\n}": typeof types.PostBodyFragmentDoc,
};
const documents: Documents = {
    "fragment PostBody on Post {\n  body\n}\n\nquery ReadPost($id: ID!) {\n  post(id: $id) {\n    id\n    title\n    ...PostBody @defer(label: \"postBody\")\n    comments @stream(initialCount: 5, label: \"comments\") {\n      id\n      text\n    }\n  }\n}": types.PostBodyFragmentDoc,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment PostBody on Post {\n  body\n}\n\nquery ReadPost($id: ID!) {\n  post(id: $id) {\n    id\n    title\n    ...PostBody @defer(label: \"postBody\")\n    comments @stream(initialCount: 5, label: \"comments\") {\n      id\n      text\n    }\n  }\n}"): typeof import('./graphql').PostBodyFragmentDoc;


export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}
