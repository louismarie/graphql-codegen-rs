<template>
  <section class="panel-039">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: warehouse, component #039
const title = 'Panel 039';
const DOC_039 = gql`
  mutation UpdatePrice039($sku: String!, $priceCents: Int!) {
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
.panel-039 { padding: 8px; }
</style>
