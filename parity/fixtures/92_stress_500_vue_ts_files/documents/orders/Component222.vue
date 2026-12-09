<template>
  <section class="panel-222">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #222
const title = 'Panel 222';
const DOC_222 = graphql(`
  query SearchCatalog222($query: String!) {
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
.panel-222 { padding: 8px; }
</style>
