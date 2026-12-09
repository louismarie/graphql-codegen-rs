<template>
  <section class="panel-179">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: warehouse, component #179
const title = 'Panel 179';
const DOC_179 = gql`
  mutation UpdatePrice179($sku: String!, $priceCents: Int!) {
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
.panel-179 { padding: 8px; }
</style>
