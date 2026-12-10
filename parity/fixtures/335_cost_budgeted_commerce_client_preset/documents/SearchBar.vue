<script setup lang="ts">
import { graphql } from '../gql';
const SearchCatalogDoc = graphql(/* GraphQL */ `
  query SearchCatalogHits($term: String!, $limit: Int = 10) {
    searchCatalog(term: $term, limit: $limit) {
      __typename
      ... on Product { id sku name price }
      ... on BundleHit { id bundleCode discountPct }
      ... on DeepAnalyticsHit { id cohort events(limit: 3) { id rating } }
    }
  }
`);
</script>
<template><div /></template>
