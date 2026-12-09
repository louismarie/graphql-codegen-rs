<template>
  <section class="panel-202">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #202
const title = 'Panel 202';
const DOC_202 = graphql(`
  query SearchCatalog202($query: String!) {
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
.panel-202 { padding: 8px; }
</style>
