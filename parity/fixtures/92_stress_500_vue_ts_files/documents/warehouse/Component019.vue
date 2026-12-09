<template>
  <section class="panel-019">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: warehouse, component #019
const title = 'Panel 019';
const DOC_019 = gql`
  mutation UpdatePrice019($sku: String!, $priceCents: Int!) {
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
.panel-019 { padding: 8px; }
</style>
