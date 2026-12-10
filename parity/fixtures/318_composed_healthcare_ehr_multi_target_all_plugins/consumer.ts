import type { StrictTypedTypePolicies } from './apollo-helpers';
import { LoadPatientChart, WritePrescription } from './document-nodes';
import { EhrOperations } from './named-operations';
import type { Resolvers } from './resolvers';

export const policies: StrictTypedTypePolicies = {
  Encounter: { keyFields: ['id'] },
  Patient: { keyFields: ['mrn'] },
  Prescription: { keyFields: ['rxNumber'] },
};
export const checks = [LoadPatientChart.kind, WritePrescription.kind, EhrOperations.Query.LoadPatientChart] as const;
export type EhrResolvers = Resolvers;
