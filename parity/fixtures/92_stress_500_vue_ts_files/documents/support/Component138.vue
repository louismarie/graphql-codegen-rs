<template>
  <section class="panel-138">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #138
const title = 'Panel 138';
const DOC_138 = graphql(`
  query SearchCatalog138($query: String!) {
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
.panel-138 { padding: 8px; }
</style>
