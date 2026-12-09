<template>
  <section class="panel-247">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: analytics, component #247
const title = 'Panel 247';
const DOC_247 = gql`
  mutation UpdatePrice247($sku: String!, $priceCents: Int!) {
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
.panel-247 { padding: 8px; }
</style>
