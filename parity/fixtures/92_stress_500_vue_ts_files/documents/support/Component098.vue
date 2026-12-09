<template>
  <section class="panel-098">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #098
const title = 'Panel 098';
const DOC_098 = graphql(`
  query SearchCatalog098($query: String!) {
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
.panel-098 { padding: 8px; }
</style>
