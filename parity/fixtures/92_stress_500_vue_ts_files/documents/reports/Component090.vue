<template>
  <section class="panel-090">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: reports, component #090
const title = 'Panel 090';
const DOC_090 = graphql(`
  query SearchCatalog090($query: String!) {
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
.panel-090 { padding: 8px; }
</style>
