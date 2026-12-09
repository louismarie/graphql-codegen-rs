<template>
  <section class="panel-158">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #158
const title = 'Panel 158';
const DOC_158 = graphql(`
  query SearchCatalog158($query: String!) {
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
.panel-158 { padding: 8px; }
</style>
