<template>
  <section class="panel-103">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: billing, component #103
const title = 'Panel 103';
const DOC_103 = gql`
  mutation UpdatePrice103($sku: String!, $priceCents: Int!) {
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
.panel-103 { padding: 8px; }
</style>
