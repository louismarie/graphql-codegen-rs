<template>
  <section class="panel-078">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #078
const title = 'Panel 078';
const DOC_078 = graphql(`
  query SearchCatalog078($query: String!) {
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
.panel-078 { padding: 8px; }
</style>
