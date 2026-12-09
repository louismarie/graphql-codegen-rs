<template>
  <section class="panel-062">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #062
const title = 'Panel 062';
const DOC_062 = graphql(`
  query SearchCatalog062($query: String!) {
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
.panel-062 { padding: 8px; }
</style>
