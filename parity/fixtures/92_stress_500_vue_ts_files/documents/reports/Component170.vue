<template>
  <section class="panel-170">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #170
const title = 'Panel 170';
const DOC_170 = graphql(`
  query SearchCatalog170($query: String!) {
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
.panel-170 { padding: 8px; }
</style>
