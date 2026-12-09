<template>
  <section class="panel-230">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #230
const title = 'Panel 230';
const DOC_230 = graphql(`
  query SearchCatalog230($query: String!) {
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
.panel-230 { padding: 8px; }
</style>
