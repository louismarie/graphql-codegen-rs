<template>
  <section class="panel-210">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #210
const title = 'Panel 210';
const DOC_210 = graphql(`
  query SearchCatalog210($query: String!) {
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
.panel-210 { padding: 8px; }
</style>
