<template>
  <section class="panel-150">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #150
const title = 'Panel 150';
const DOC_150 = graphql(`
  query SearchCatalog150($query: String!) {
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
.panel-150 { padding: 8px; }
</style>
