<template>
  <section class="panel-127">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: analytics, component #127
const title = 'Panel 127';
const DOC_127 = gql`
  mutation UpdatePrice127($sku: String!, $priceCents: Int!) {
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
.panel-127 { padding: 8px; }
</style>
