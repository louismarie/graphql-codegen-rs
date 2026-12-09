<template>
  <section class="panel-082">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #082
const title = 'Panel 082';
const DOC_082 = graphql(`
  query SearchCatalog082($query: String!) {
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
.panel-082 { padding: 8px; }
</style>
