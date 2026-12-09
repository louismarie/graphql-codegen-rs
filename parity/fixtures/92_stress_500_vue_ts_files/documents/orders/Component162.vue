<template>
  <section class="panel-162">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #162
const title = 'Panel 162';
const DOC_162 = graphql(`
  query SearchCatalog162($query: String!) {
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
.panel-162 { padding: 8px; }
</style>
