<template>
  <section class="panel-003">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: billing, component #003
const title = 'Panel 003';
const DOC_003 = gql`
  mutation UpdatePrice003($sku: String!, $priceCents: Int!) {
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
.panel-003 { padding: 8px; }
</style>
