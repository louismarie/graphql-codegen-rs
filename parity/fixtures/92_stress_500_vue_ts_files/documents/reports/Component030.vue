<template>
  <section class="panel-030">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #030
const title = 'Panel 030';
const DOC_030 = graphql(`
  query SearchCatalog030($query: String!) {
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
.panel-030 { padding: 8px; }
</style>
