import type { ExecutionResult } from 'graphql';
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

export type PatientChartFragment = { mrn: string, fullName: string, birthYear: number, pediatricDosingEligible: boolean };

export type LoadPatientChartQueryVariables = Exact<{
  mrn: string | number;
}>;


export type LoadPatientChartQuery = { patient: { mrn: string, fullName: string, birthYear: number, pediatricDosingEligible: boolean, encounters: Array<{ id: string, triage: TriageLevel, admittedAt: string, copayDue: number }>, prescriptions: Array<{ rxNumber: string, medication: string, dosageMg: number }> } | null };

export type WritePrescriptionMutationVariables = Exact<{
  input: IssueRxInput;
}>;


export type WritePrescriptionMutation = { issuePrescription: { rxNumber: string, medication: string, dosageMg: number, issuedAt: string } };

export type WatchPatientEncountersSubscriptionVariables = Exact<{
  mrn: string | number;
}>;


export type WatchPatientEncountersSubscription = { encounterStatusChanged: { id: string, triage: TriageLevel, copayDue: number } };

export const PatientChartFragmentDoc = `
    fragment PatientChart on Patient {
  mrn
  fullName
  birthYear
  pediatricDosingEligible
}
    `;
export const LoadPatientChartDocument = `
    query LoadPatientChart($mrn: ID!) {
  patient(mrn: $mrn) {
    ...PatientChart
    encounters {
      id
      triage
      admittedAt
      copayDue
    }
    prescriptions {
      rxNumber
      medication
      dosageMg
    }
  }
}
    fragment PatientChart on Patient {
  mrn
  fullName
  birthYear
  pediatricDosingEligible
}`;
export const WritePrescriptionDocument = `
    mutation WritePrescription($input: IssueRxInput!) {
  issuePrescription(input: $input) {
    rxNumber
    medication
    dosageMg
    issuedAt
  }
}
    `;
export const WatchPatientEncountersDocument = `
    subscription WatchPatientEncounters($mrn: ID!) {
  encounterStatusChanged(mrn: $mrn) {
    id
    triage
    copayDue
  }
}
    `;
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    LoadPatientChart(variables: LoadPatientChartQueryVariables, options?: C): Promise<ExecutionResult<LoadPatientChartQuery, E>> {
      return requester<LoadPatientChartQuery, LoadPatientChartQueryVariables>(LoadPatientChartDocument, variables, options) as Promise<ExecutionResult<LoadPatientChartQuery, E>>;
    },
    WritePrescription(variables: WritePrescriptionMutationVariables, options?: C): Promise<ExecutionResult<WritePrescriptionMutation, E>> {
      return requester<WritePrescriptionMutation, WritePrescriptionMutationVariables>(WritePrescriptionDocument, variables, options) as Promise<ExecutionResult<WritePrescriptionMutation, E>>;
    },
    WatchPatientEncounters(variables: WatchPatientEncountersSubscriptionVariables, options?: C): AsyncIterable<ExecutionResult<WatchPatientEncountersSubscription, E>> {
      return requester<WatchPatientEncountersSubscription, WatchPatientEncountersSubscriptionVariables>(WatchPatientEncountersDocument, variables, options) as AsyncIterable<ExecutionResult<WatchPatientEncountersSubscription, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;