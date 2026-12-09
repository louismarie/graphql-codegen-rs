<template>
  <section class="panel-238">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: support, component #238
const title = 'Panel 238';
const DOC_238 = graphql(`
  query SearchCatalog238($query: String!) {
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
.panel-238 { padding: 8px; }
</style>
