<template>
  <section class="panel-243">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: billing, component #243
const title = 'Panel 243';
const DOC_243 = gql`
  mutation UpdatePrice243($sku: String!, $priceCents: Int!) {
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
.panel-243 { padding: 8px; }
</style>
