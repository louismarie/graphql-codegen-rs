<template>
  <section class="panel-038">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #038
const title = 'Panel 038';
const DOC_038 = graphql(`
  query SearchCatalog038($query: String!) {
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
.panel-038 { padding: 8px; }
</style>
