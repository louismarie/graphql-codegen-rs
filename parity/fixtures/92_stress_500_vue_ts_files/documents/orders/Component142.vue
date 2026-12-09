<template>
  <section class="panel-142">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #142
const title = 'Panel 142';
const DOC_142 = graphql(`
  query SearchCatalog142($query: String!) {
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
.panel-142 { padding: 8px; }
</style>
