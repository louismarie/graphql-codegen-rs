<template>
  <section class="panel-118">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #118
const title = 'Panel 118';
const DOC_118 = graphql(`
  query SearchCatalog118($query: String!) {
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
.panel-118 { padding: 8px; }
</style>
