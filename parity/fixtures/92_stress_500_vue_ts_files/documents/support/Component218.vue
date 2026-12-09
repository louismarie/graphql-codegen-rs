<template>
  <section class="panel-218">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #218
const title = 'Panel 218';
const DOC_218 = graphql(`
  query SearchCatalog218($query: String!) {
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
.panel-218 { padding: 8px; }
</style>
