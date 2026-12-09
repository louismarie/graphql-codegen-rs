<template>
  <section class="panel-178">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #178
const title = 'Panel 178';
const DOC_178 = graphql(`
  query SearchCatalog178($query: String!) {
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
.panel-178 { padding: 8px; }
</style>
