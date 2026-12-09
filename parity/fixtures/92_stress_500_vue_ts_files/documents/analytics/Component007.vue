<template>
  <section class="panel-007">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: analytics, component #007
const title = 'Panel 007';
const DOC_007 = gql`
  mutation UpdatePrice007($sku: String!, $priceCents: Int!) {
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
.panel-007 { padding: 8px; }
</style>
