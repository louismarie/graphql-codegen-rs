<script setup lang="ts">
import { gql } from 'graphql-tag';
const SEARCH_Q = gql`
  query CatalogSearch($term: String!) {
    searchCatalog(term: $term, limit: 10) {
      __typename
      ... on Product { ...SharedProd }
      ... on BundleHit { id bundleCode discountPct }
    }
  }
`;
</script>
<template><div /></template>
