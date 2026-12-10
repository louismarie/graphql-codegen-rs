import type * as Types from '../types';

import gql from 'graphql-tag';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type TriageLevel =
  | 'EMERGENT'
  | 'ROUTINE'
  | 'URGENT';

export type FetchPatientQueryVariables = Exact<{
  mrn: string | number;
}>;


export type FetchPatientQuery = { patient: { mrn: string, fullName: string, pediatricDosingEligible: boolean } | null };

export type FetchEncounterQueryVariables = Exact<{
  id: string | number;
}>;


export type FetchEncounterQuery = { encounter: { id: string, triage: Types.TriageLevel, notes: string, copayDue: number } | null };


export const FetchPatient = gql`
    query FetchPatient($mrn: ID!) {
  patient(mrn: $mrn) {
    mrn
    fullName
    pediatricDosingEligible
  }
}
    `;
export const FetchEncounter = gql`
    query FetchEncounter($id: ID!) {
  encounter(id: $id) {
    id
    triage
    notes
    copayDue
  }
}
    `;
export const namedOperations = {
  Query: {
    FetchPatient: 'FetchPatient',
    FetchEncounter: 'FetchEncounter'
  }
}