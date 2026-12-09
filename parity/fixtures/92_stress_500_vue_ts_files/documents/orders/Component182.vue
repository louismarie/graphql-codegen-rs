<template>
  <section class="panel-182">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: orders, component #182
const title = 'Panel 182';
const DOC_182 = graphql(`
  query SearchCatalog182($query: String!) {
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
.panel-182 { padding: 8px; }
</style>
