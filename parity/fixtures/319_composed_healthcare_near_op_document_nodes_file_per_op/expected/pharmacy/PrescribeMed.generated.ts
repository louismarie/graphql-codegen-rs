import type * as Types from '../types';

import gql from 'graphql-tag';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type IssueRxInput = {
  dosageMg: number;
  medication: string;
  mrn: string | number;
};

export type TriageLevel =
  | 'EMERGENT'
  | 'ROUTINE'
  | 'URGENT';

export type PrescribeMedMutationVariables = Exact<{
  input: Types.IssueRxInput;
}>;


export type PrescribeMedMutation = { issuePrescription: { rxNumber: string, medication: string, dosageMg: number } };

export type StreamEncounterSubscriptionVariables = Exact<{
  mrn: string | number;
}>;


export type StreamEncounterSubscription = { encounterStatusChanged: { id: string, triage: Types.TriageLevel } };


export const PrescribeMed = gql`
    mutation PrescribeMed($input: IssueRxInput!) {
  issuePrescription(input: $input) {
    rxNumber
    medication
    dosageMg
  }
}
    `;
export const StreamEncounter = gql`
    subscription StreamEncounter($mrn: ID!) {
  encounterStatusChanged(mrn: $mrn) {
    id
    triage
  }
}
    `;
export const namedOperations = {
  Mutation: {
    PrescribeMed: 'PrescribeMed'
  },
  Subscription: {
    StreamEncounter: 'StreamEncounter'
  }
}