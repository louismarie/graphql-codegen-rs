<script setup lang="ts">
import { graphql } from '../gql';
const SearchDoc = graphql(/* GraphQL */ `
  query SearchCostCatalog($term: String!) {
    searchCatalog(term: $term, limit: 8) {
      __typename
      ... on Product { ...ProdCard }
      ... on BundleHit { id bundleCode discountPct }
      ... on DeepAnalyticsHit { id cohort }
    }
  }
`);
</script>
<template><div /></template>
