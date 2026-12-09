<template>
  <section class="panel-059">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: warehouse, component #059
const title = 'Panel 059';
const DOC_059 = gql`
  mutation UpdatePrice059($sku: String!, $priceCents: Int!) {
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
.panel-059 { padding: 8px; }
</style>
