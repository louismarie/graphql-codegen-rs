<template>
  <section class="panel-095">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: customers, component #095
const title = 'Panel 095';
const DOC_095 = gql`
  mutation UpdatePrice095($sku: String!, $priceCents: Int!) {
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
.panel-095 { padding: 8px; }
</style>
