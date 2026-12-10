import type { ExecutionResult } from 'graphql';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type TrialPhase =
  | 'PHASE_I'
  | 'PHASE_II'
  | 'PHASE_III'
  | 'PHASE_IV';

export type AdvanceSpecimenPhaseMutationVariables = Exact<{
  specimenId: string | number;
  phase: TrialPhase;
}>;


export type AdvanceSpecimenPhaseMutation = { advanceTrialPhase: { id: string, protocolCode: string, sampleBarcode: string, phase: TrialPhase, updatedAt: Date } };

export type SpecimenCardFragment = { id: string, protocolCode: string, sampleBarcode: string, phase: TrialPhase, updatedAt: Date };

export type ListClinicalSpecimensQueryVariables = Exact<{
  first?: number | null | undefined;
}>;


export type ListClinicalSpecimensQuery = { specimens: { totalCount: number, pageInfo: { hasNextPage: boolean, endCursor: string | null }, edges: Array<{ cursor: string, node: { id: string, protocolCode: string, sampleBarcode: string, phase: TrialPhase, updatedAt: Date } }> }, clinicalEntities: Array<{ __typename: 'Biospecimen', sampleBarcode: string, phase: TrialPhase, id: string, protocolCode: string }> };

export type WatchSpecimensSubscriptionVariables = Exact<{
  protocolCode: string;
}>;


export type WatchSpecimensSubscription = { specimenUpdated: { id: string, protocolCode: string, sampleBarcode: string, phase: TrialPhase, updatedAt: Date } };

export const SpecimenCardFragmentDoc = `
    fragment SpecimenCard on Biospecimen {
  id
  protocolCode
  sampleBarcode
  phase
  updatedAt
}
    `;
export const AdvanceSpecimenPhaseDocument = `
    mutation AdvanceSpecimenPhase($specimenId: ID!, $phase: TrialPhase!) {
  advanceTrialPhase(specimenId: $specimenId, phase: $phase) {
    ...SpecimenCard
  }
}
    fragment SpecimenCard on Biospecimen {
  id
  protocolCode
  sampleBarcode
  phase
  updatedAt
}`;
export const ListClinicalSpecimensDocument = `
    query ListClinicalSpecimens($first: Int = 50) {
  specimens(first: $first) {
    totalCount
    pageInfo {
      hasNextPage
      endCursor
    }
    edges {
      cursor
      node {
        ...SpecimenCard
      }
    }
  }
  clinicalEntities {
    __typename
    id
    protocolCode
    ... on Biospecimen {
      sampleBarcode
      phase
    }
  }
}
    fragment SpecimenCard on Biospecimen {
  id
  protocolCode
  sampleBarcode
  phase
  updatedAt
}`;
export const WatchSpecimensDocument = `
    subscription WatchSpecimens($protocolCode: String!) {
  specimenUpdated(protocolCode: $protocolCode) {
    ...SpecimenCard
  }
}
    fragment SpecimenCard on Biospecimen {
  id
  protocolCode
  sampleBarcode
  phase
  updatedAt
}`;
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    AdvanceSpecimenPhase(variables: AdvanceSpecimenPhaseMutationVariables, options?: C): Promise<ExecutionResult<AdvanceSpecimenPhaseMutation, E>> {
      return requester<AdvanceSpecimenPhaseMutation, AdvanceSpecimenPhaseMutationVariables>(AdvanceSpecimenPhaseDocument, variables, options) as Promise<ExecutionResult<AdvanceSpecimenPhaseMutation, E>>;
    },
    ListClinicalSpecimens(variables?: ListClinicalSpecimensQueryVariables, options?: C): Promise<ExecutionResult<ListClinicalSpecimensQuery, E>> {
      return requester<ListClinicalSpecimensQuery, ListClinicalSpecimensQueryVariables>(ListClinicalSpecimensDocument, variables, options) as Promise<ExecutionResult<ListClinicalSpecimensQuery, E>>;
    },
    WatchSpecimens(variables: WatchSpecimensSubscriptionVariables, options?: C): AsyncIterable<ExecutionResult<WatchSpecimensSubscription, E>> {
      return requester<WatchSpecimensSubscription, WatchSpecimensSubscriptionVariables>(WatchSpecimensDocument, variables, options) as AsyncIterable<ExecutionResult<WatchSpecimensSubscription, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;