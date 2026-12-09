<template>
  <section class="panel-119">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: warehouse, component #119
const title = 'Panel 119';
const DOC_119 = gql`
  mutation UpdatePrice119($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
</script>

<style scoped>
.panel-119 { padding: 8px; }
</style>
