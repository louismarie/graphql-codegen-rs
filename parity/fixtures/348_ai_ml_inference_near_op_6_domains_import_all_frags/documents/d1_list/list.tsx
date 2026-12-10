import { gql } from '@apollo/client'; export const Q1 = gql`query D1ListEp { endpoints(first: 10) { edges { node { ...EpCore } } } }`;
