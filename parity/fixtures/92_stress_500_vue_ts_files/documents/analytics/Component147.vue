<template>
  <section class="panel-147">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: analytics, component #147
const title = 'Panel 147';
const DOC_147 = gql`
  mutation UpdatePrice147($sku: String!, $priceCents: Int!) {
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
.panel-147 { padding: 8px; }
</style>
