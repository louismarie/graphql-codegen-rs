import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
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

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    LoadPatientChart(variables: LoadPatientChartQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: LoadPatientChartQuery; errors?: GraphQLError[]; extensions?: any; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<LoadPatientChartQuery>(LoadPatientChartDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'LoadPatientChart', 'query', variables);
    },
    WritePrescription(variables: WritePrescriptionMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: WritePrescriptionMutation; errors?: GraphQLError[]; extensions?: any; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<WritePrescriptionMutation>(WritePrescriptionDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'WritePrescription', 'mutation', variables);
    },
    WatchPatientEncounters(variables: WatchPatientEncountersSubscriptionVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: WatchPatientEncountersSubscription; errors?: GraphQLError[]; extensions?: any; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<WatchPatientEncountersSubscription>(WatchPatientEncountersDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'WatchPatientEncounters', 'subscription', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;