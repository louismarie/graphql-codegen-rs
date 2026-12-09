<template>
  <section class="panel-022">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #022
const title = 'Panel 022';
const DOC_022 = graphql(`
  query SearchCatalog022($query: String!) {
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
.panel-022 { padding: 8px; }
</style>
