<template>
  <section class="panel-070">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #070
const title = 'Panel 070';
const DOC_070 = graphql(`
  query SearchCatalog070($query: String!) {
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
.panel-070 { padding: 8px; }
</style>
