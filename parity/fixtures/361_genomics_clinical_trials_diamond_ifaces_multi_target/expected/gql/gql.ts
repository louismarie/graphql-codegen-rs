/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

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
    "\n  mutation AdvanceSpecimenPhase($specimenId: ID!, $phase: TrialPhase!) {\n    advanceTrialPhase(specimenId: $specimenId, phase: $phase) { ...SpecimenCard }\n  }\n": typeof types.AdvanceSpecimenPhaseDocument,
    "fragment SpecimenCard on Biospecimen { id protocolCode sampleBarcode phase updatedAt }": typeof types.SpecimenCardFragmentDoc,
    "\n  query ListClinicalSpecimens($first: Int = 50) {\n    specimens(first: $first) { totalCount pageInfo { hasNextPage endCursor } edges { cursor node { ...SpecimenCard } } }\n    clinicalEntities { __typename id protocolCode ... on Biospecimen { sampleBarcode phase } }\n  }\n": typeof types.ListClinicalSpecimensDocument,
    "subscription WatchSpecimens($protocolCode: String!) {\n  specimenUpdated(protocolCode: $protocolCode) {\n    ...SpecimenCard\n  }\n}": typeof types.WatchSpecimensDocument,
};
const documents: Documents = {
    "\n  mutation AdvanceSpecimenPhase($specimenId: ID!, $phase: TrialPhase!) {\n    advanceTrialPhase(specimenId: $specimenId, phase: $phase) { ...SpecimenCard }\n  }\n": types.AdvanceSpecimenPhaseDocument,
    "fragment SpecimenCard on Biospecimen { id protocolCode sampleBarcode phase updatedAt }": types.SpecimenCardFragmentDoc,
    "\n  query ListClinicalSpecimens($first: Int = 50) {\n    specimens(first: $first) { totalCount pageInfo { hasNextPage endCursor } edges { cursor node { ...SpecimenCard } } }\n    clinicalEntities { __typename id protocolCode ... on Biospecimen { sampleBarcode phase } }\n  }\n": types.ListClinicalSpecimensDocument,
    "subscription WatchSpecimens($protocolCode: String!) {\n  specimenUpdated(protocolCode: $protocolCode) {\n    ...SpecimenCard\n  }\n}": types.WatchSpecimensDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation AdvanceSpecimenPhase($specimenId: ID!, $phase: TrialPhase!) {\n    advanceTrialPhase(specimenId: $specimenId, phase: $phase) { ...SpecimenCard }\n  }\n"): (typeof documents)["\n  mutation AdvanceSpecimenPhase($specimenId: ID!, $phase: TrialPhase!) {\n    advanceTrialPhase(specimenId: $specimenId, phase: $phase) { ...SpecimenCard }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment SpecimenCard on Biospecimen { id protocolCode sampleBarcode phase updatedAt }"): (typeof documents)["fragment SpecimenCard on Biospecimen { id protocolCode sampleBarcode phase updatedAt }"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ListClinicalSpecimens($first: Int = 50) {\n    specimens(first: $first) { totalCount pageInfo { hasNextPage endCursor } edges { cursor node { ...SpecimenCard } } }\n    clinicalEntities { __typename id protocolCode ... on Biospecimen { sampleBarcode phase } }\n  }\n"): (typeof documents)["\n  query ListClinicalSpecimens($first: Int = 50) {\n    specimens(first: $first) { totalCount pageInfo { hasNextPage endCursor } edges { cursor node { ...SpecimenCard } } }\n    clinicalEntities { __typename id protocolCode ... on Biospecimen { sampleBarcode phase } }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "subscription WatchSpecimens($protocolCode: String!) {\n  specimenUpdated(protocolCode: $protocolCode) {\n    ...SpecimenCard\n  }\n}"): (typeof documents)["subscription WatchSpecimens($protocolCode: String!) {\n  specimenUpdated(protocolCode: $protocolCode) {\n    ...SpecimenCard\n  }\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;