<template>
  <section class="panel-242">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #242
const title = 'Panel 242';
const DOC_242 = graphql(`
  query SearchCatalog242($query: String!) {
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
.panel-242 { padding: 8px; }
</style>
