<template>
  <section class="panel-110">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #110
const title = 'Panel 110';
const DOC_110 = graphql(`
  query SearchCatalog110($query: String!) {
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
.panel-110 { padding: 8px; }
</style>
