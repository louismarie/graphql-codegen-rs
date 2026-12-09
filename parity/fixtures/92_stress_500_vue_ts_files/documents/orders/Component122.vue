<template>
  <section class="panel-122">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #122
const title = 'Panel 122';
const DOC_122 = graphql(`
  query SearchCatalog122($query: String!) {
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
.panel-122 { padding: 8px; }
</style>
