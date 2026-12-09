<template>
  <section class="panel-002">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #002
const title = 'Panel 002';
const DOC_002 = graphql(`
  query SearchCatalog002($query: String!) {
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
.panel-002 { padding: 8px; }
</style>
