<template>
  <section class="panel-102">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #102
const title = 'Panel 102';
const DOC_102 = graphql(`
  query SearchCatalog102($query: String!) {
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
.panel-102 { padding: 8px; }
</style>
