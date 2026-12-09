<template>
  <section class="panel-123">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: billing, component #123
const title = 'Panel 123';
const DOC_123 = gql`
  mutation UpdatePrice123($sku: String!, $priceCents: Int!) {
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
.panel-123 { padding: 8px; }
</style>
