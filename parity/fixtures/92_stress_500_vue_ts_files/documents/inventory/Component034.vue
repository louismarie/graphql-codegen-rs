<template>
  <section class="panel-034">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: inventory, component #034
const title = 'Panel 034';
const DOC_034 = graphql(`
  query SearchCatalog034($query: String!) {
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
.panel-034 { padding: 8px; }
</style>
