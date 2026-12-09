<template>
  <section class="panel-198">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #198
const title = 'Panel 198';
const DOC_198 = graphql(`
  query SearchCatalog198($query: String!) {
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
.panel-198 { padding: 8px; }
</style>
