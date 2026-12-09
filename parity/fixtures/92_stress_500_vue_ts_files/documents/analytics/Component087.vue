<template>
  <section class="panel-087">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: analytics, component #087
const title = 'Panel 087';
const DOC_087 = gql`
  mutation UpdatePrice087($sku: String!, $priceCents: Int!) {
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
.panel-087 { padding: 8px; }
</style>
