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
    "fragment PlayableTile on Playable {\n  __typename\n  ... on Movie {\n    id\n    title\n    runtimeMin\n  }\n  ... on Episode {\n    id\n    title\n    season\n    number\n  }\n}\n\nquery BrowseCatalog($limit: Int = 20) {\n  catalog(limit: $limit) {\n    ...PlayableTile\n  }\n}\n\nmutation SyncProgress($assetId: ID!, $positionSec: Int!, $quality: StreamQuality = HD) {\n  reportProgress(assetId: $assetId, positionSec: $positionSec, quality: $quality) {\n    assetId\n    positionSec\n    quality\n    at\n  }\n}\n\nsubscription OnPlaybackSynced($profileId: ID!) {\n  playbackSynced(profileId: $profileId) {\n    assetId\n    positionSec\n    quality\n    at\n  }\n}": typeof types.PlayableTileFragmentDoc,
};
const documents: Documents = {
    "fragment PlayableTile on Playable {\n  __typename\n  ... on Movie {\n    id\n    title\n    runtimeMin\n  }\n  ... on Episode {\n    id\n    title\n    season\n    number\n  }\n}\n\nquery BrowseCatalog($limit: Int = 20) {\n  catalog(limit: $limit) {\n    ...PlayableTile\n  }\n}\n\nmutation SyncProgress($assetId: ID!, $positionSec: Int!, $quality: StreamQuality = HD) {\n  reportProgress(assetId: $assetId, positionSec: $positionSec, quality: $quality) {\n    assetId\n    positionSec\n    quality\n    at\n  }\n}\n\nsubscription OnPlaybackSynced($profileId: ID!) {\n  playbackSynced(profileId: $profileId) {\n    assetId\n    positionSec\n    quality\n    at\n  }\n}": types.PlayableTileFragmentDoc,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment PlayableTile on Playable {\n  __typename\n  ... on Movie {\n    id\n    title\n    runtimeMin\n  }\n  ... on Episode {\n    id\n    title\n    season\n    number\n  }\n}\n\nquery BrowseCatalog($limit: Int = 20) {\n  catalog(limit: $limit) {\n    ...PlayableTile\n  }\n}\n\nmutation SyncProgress($assetId: ID!, $positionSec: Int!, $quality: StreamQuality = HD) {\n  reportProgress(assetId: $assetId, positionSec: $positionSec, quality: $quality) {\n    assetId\n    positionSec\n    quality\n    at\n  }\n}\n\nsubscription OnPlaybackSynced($profileId: ID!) {\n  playbackSynced(profileId: $profileId) {\n    assetId\n    positionSec\n    quality\n    at\n  }\n}"): typeof import('./graphql').PlayableTileFragmentDoc;


export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}
