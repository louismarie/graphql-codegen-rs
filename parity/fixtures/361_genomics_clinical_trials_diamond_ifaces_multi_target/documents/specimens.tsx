import { graphql } from '../gql';
export const SpecFrag = graphql(/* GraphQL */ `fragment SpecimenCard on Biospecimen { id protocolCode sampleBarcode phase updatedAt }`);
export const ListSpec = graphql(/* GraphQL */ `
  query ListClinicalSpecimens($first: Int = 50) {
    specimens(first: $first) { totalCount pageInfo { hasNextPage endCursor } edges { cursor node { ...SpecimenCard } } }
    clinicalEntities { __typename id protocolCode ... on Biospecimen { sampleBarcode phase } }
  }
`);
