import { gql } from '@apollo/client';
export const BioFragSpecimenCardDoc = /*#__PURE__*/ gql`
    fragment SpecimenCard on Biospecimen {
  id
  protocolCode
  sampleBarcode
  phase
  updatedAt
}
    `;
export const BioAdvanceSpecimenPhaseDoc = /*#__PURE__*/ gql`
    mutation AdvanceSpecimenPhase($specimenId: ID!, $phase: TrialPhase!) {
  advanceTrialPhase(specimenId: $specimenId, phase: $phase) {
    ...SpecimenCard
  }
}
    ${BioFragSpecimenCardDoc}`;
export const BioListClinicalSpecimensDoc = /*#__PURE__*/ gql`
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
    ${BioFragSpecimenCardDoc}`;
export const BioWatchSpecimensDoc = /*#__PURE__*/ gql`
    subscription WatchSpecimens($protocolCode: String!) {
  specimenUpdated(protocolCode: $protocolCode) {
    ...SpecimenCard
  }
}
    ${BioFragSpecimenCardDoc}`;