<template>
  <section class="panel-042">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #042
const title = 'Panel 042';
const DOC_042 = graphql(`
  query SearchCatalog042($query: String!) {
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
.panel-042 { padding: 8px; }
</style>
