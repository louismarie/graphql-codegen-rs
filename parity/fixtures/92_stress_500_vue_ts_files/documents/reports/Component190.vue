<template>
  <section class="panel-190">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #190
const title = 'Panel 190';
const DOC_190 = graphql(`
  query SearchCatalog190($query: String!) {
    search(query: $query) {
      __typename
      ... on Account {
        id
        name
      }
      ... on Product {
        id
        sku
        title
        metadata
      }
      ... on Order {
        id
        code
        status
      }
    }
  }
`);
</script>

<style scoped>
.panel-190 { padding: 8px; }
</style>
