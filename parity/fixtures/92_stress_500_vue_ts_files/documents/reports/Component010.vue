<template>
  <section class="panel-010">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #010
const title = 'Panel 010';
const DOC_010 = graphql(`
  query SearchCatalog010($query: String!) {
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
.panel-010 { padding: 8px; }
</style>
