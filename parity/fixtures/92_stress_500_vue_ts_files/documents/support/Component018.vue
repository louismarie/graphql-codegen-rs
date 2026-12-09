<template>
  <section class="panel-018">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #018
const title = 'Panel 018';
const DOC_018 = graphql(`
  query SearchCatalog018($query: String!) {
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
.panel-018 { padding: 8px; }
</style>
