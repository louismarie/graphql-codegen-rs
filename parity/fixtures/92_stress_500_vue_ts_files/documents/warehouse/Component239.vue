<template>
  <section class="panel-239">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: warehouse, component #239
const title = 'Panel 239';
const DOC_239 = gql`
  mutation UpdatePrice239($sku: String!, $priceCents: Int!) {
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
.panel-239 { padding: 8px; }
</style>
