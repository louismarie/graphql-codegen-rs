<template>
  <section class="panel-219">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: warehouse, component #219
const title = 'Panel 219';
const DOC_219 = gql`
  mutation UpdatePrice219($sku: String!, $priceCents: Int!) {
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
.panel-219 { padding: 8px; }
</style>
