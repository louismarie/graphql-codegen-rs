import type { StrictTypedTypePolicies } from './apollo-helpers';
import { GenomicsOps } from './named-operations';
import { BioFragSpecimenCardDoc, BioListClinicalSpecimensDoc, BioAdvanceSpecimenPhaseDoc, BioWatchSpecimensDoc } from './document-nodes';
import { graphql, unmask } from './gql';
import type { Resolvers } from './resolvers';
import possibleTypes from './possibleTypes';
export const policies: StrictTypedTypePolicies = {
  Audited: { keyFields: ['id'] },
  Biospecimen: { keyFields: ['id'] },
  ClinicalEntity: { keyFields: ['id'] },
  Identifiable: { keyFields: ['id'] },
  PageInfo: { keyFields: false },
  SpecimenConnection: { keyFields: false },
  SpecimenEdge: { keyFields: ['cursor'] },
};
export const out = { GenomicsOps, docs: [BioFragSpecimenCardDoc, BioListClinicalSpecimensDoc, BioAdvanceSpecimenPhaseDoc, BioWatchSpecimensDoc], graphql, unmask, possibleTypes };
export type BResolvers = Resolvers;
