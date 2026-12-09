<template>
  <section class="panel-091">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: catalog, component #091
const title = 'Panel 091';
const DOC_091 = gql`
  mutation UpdatePrice091($sku: String!, $priceCents: Int!) {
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
.panel-091 { padding: 8px; }
</style>
