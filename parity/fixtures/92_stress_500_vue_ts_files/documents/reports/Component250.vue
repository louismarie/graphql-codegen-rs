<template>
  <section class="panel-250">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #250
const title = 'Panel 250';
const DOC_250 = graphql(`
  query SearchCatalog250($query: String!) {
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
.panel-250 { padding: 8px; }
</style>
