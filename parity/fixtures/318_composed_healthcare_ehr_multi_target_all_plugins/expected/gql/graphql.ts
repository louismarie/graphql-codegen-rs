/* eslint-disable */
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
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

export type PatientChartFragment = { mrn: string, fullName: string, birthYear: number, pediatricDosingEligible: boolean } & { ' $fragmentName'?: 'PatientChartFragment' };

export type LoadPatientChartQueryVariables = Exact<{
  mrn: string | number;
}>;


export type LoadPatientChartQuery = { patient: (
    { encounters: Array<{ id: string, triage: TriageLevel, admittedAt: string, copayDue: number }>, prescriptions: Array<{ rxNumber: string, medication: string, dosageMg: number }> }
    & { ' $fragmentRefs'?: { 'PatientChartFragment': PatientChartFragment } }
  ) | null };

export type WritePrescriptionMutationVariables = Exact<{
  input: IssueRxInput;
}>;


export type WritePrescriptionMutation = { issuePrescription: { rxNumber: string, medication: string, dosageMg: number, issuedAt: string } };

export type WatchPatientEncountersSubscriptionVariables = Exact<{
  mrn: string | number;
}>;


export type WatchPatientEncountersSubscription = { encounterStatusChanged: { id: string, triage: TriageLevel, copayDue: number } };

export const PatientChartFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PatientChart"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Patient"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"mrn"}},{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"birthYear"}},{"kind":"Field","name":{"kind":"Name","value":"pediatricDosingEligible"}}]}}]} as unknown as DocumentNode<PatientChartFragment, unknown>;
export const LoadPatientChartDocument = {"__meta__":{"hash":"sha256:d3a68006514c2a301bcbb0f1a2046e212671e23bd78382468ffa7275df7d4e59"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"LoadPatientChart"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"mrn"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"patient"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"mrn"},"value":{"kind":"Variable","name":{"kind":"Name","value":"mrn"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PatientChart"}},{"kind":"Field","name":{"kind":"Name","value":"encounters"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"triage"}},{"kind":"Field","name":{"kind":"Name","value":"admittedAt"}},{"kind":"Field","name":{"kind":"Name","value":"copayDue"}}]}},{"kind":"Field","name":{"kind":"Name","value":"prescriptions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"rxNumber"}},{"kind":"Field","name":{"kind":"Name","value":"medication"}},{"kind":"Field","name":{"kind":"Name","value":"dosageMg"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PatientChart"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Patient"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"mrn"}},{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"birthYear"}},{"kind":"Field","name":{"kind":"Name","value":"pediatricDosingEligible"}}]}}]} as unknown as DocumentNode<LoadPatientChartQuery, LoadPatientChartQueryVariables>;
export const WritePrescriptionDocument = {"__meta__":{"hash":"sha256:ec579efc9904de428a745317d9b94c862c58aa3b26f52b3abd166c61967d567b"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"WritePrescription"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"IssueRxInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"issuePrescription"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"rxNumber"}},{"kind":"Field","name":{"kind":"Name","value":"medication"}},{"kind":"Field","name":{"kind":"Name","value":"dosageMg"}},{"kind":"Field","name":{"kind":"Name","value":"issuedAt"}}]}}]}}]} as unknown as DocumentNode<WritePrescriptionMutation, WritePrescriptionMutationVariables>;
export const WatchPatientEncountersDocument = {"__meta__":{"hash":"sha256:f3d8afa0964030fd4807938251b33d08a1717f1756614293dd6c99b6330a2844"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"WatchPatientEncounters"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"mrn"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"encounterStatusChanged"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"mrn"},"value":{"kind":"Variable","name":{"kind":"Name","value":"mrn"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"triage"}},{"kind":"Field","name":{"kind":"Name","value":"copayDue"}}]}}]}}]} as unknown as DocumentNode<WatchPatientEncountersSubscription, WatchPatientEncountersSubscriptionVariables>;