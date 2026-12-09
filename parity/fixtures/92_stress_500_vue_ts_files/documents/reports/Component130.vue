<template>
  <section class="panel-130">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #130
const title = 'Panel 130';
const DOC_130 = graphql(`
  query SearchCatalog130($query: String!) {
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
.panel-130 { padding: 8px; }
</style>
