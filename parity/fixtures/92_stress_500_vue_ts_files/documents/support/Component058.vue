<template>
  <section class="panel-058">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #058
const title = 'Panel 058';
const DOC_058 = graphql(`
  query SearchCatalog058($query: String!) {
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
.panel-058 { padding: 8px; }
</style>
