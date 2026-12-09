<template>
  <section class="panel-074">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: inventory, component #074
const title = 'Panel 074';
const DOC_074 = graphql(`
  query SearchCatalog074($query: String!) {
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
.panel-074 { padding: 8px; }
</style>
