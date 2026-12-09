<template>
  <section class="panel-050">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #050
const title = 'Panel 050';
const DOC_050 = graphql(`
  query SearchCatalog050($query: String!) {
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
.panel-050 { padding: 8px; }
</style>
