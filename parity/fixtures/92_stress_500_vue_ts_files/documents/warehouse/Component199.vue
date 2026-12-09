<template>
  <section class="panel-199">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: warehouse, component #199
const title = 'Panel 199';
const DOC_199 = gql`
  mutation UpdatePrice199($sku: String!, $priceCents: Int!) {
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
.panel-199 { padding: 8px; }
</style>
