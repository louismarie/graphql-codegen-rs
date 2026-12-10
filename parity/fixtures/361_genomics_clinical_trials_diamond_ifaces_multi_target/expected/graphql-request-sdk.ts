import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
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

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    AdvanceSpecimenPhase(variables: AdvanceSpecimenPhaseMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: AdvanceSpecimenPhaseMutation; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<AdvanceSpecimenPhaseMutation>(AdvanceSpecimenPhaseDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'AdvanceSpecimenPhase', 'mutation', variables);
    },
    ListClinicalSpecimens(variables?: ListClinicalSpecimensQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: ListClinicalSpecimensQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<ListClinicalSpecimensQuery>(ListClinicalSpecimensDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'ListClinicalSpecimens', 'query', variables);
    },
    WatchSpecimens(variables: WatchSpecimensSubscriptionVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: WatchSpecimensSubscription; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<WatchSpecimensSubscription>(WatchSpecimensDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'WatchSpecimens', 'subscription', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;