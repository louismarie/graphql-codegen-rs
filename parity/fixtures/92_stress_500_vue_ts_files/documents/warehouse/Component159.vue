<template>
  <section class="panel-159">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: warehouse, component #159
const title = 'Panel 159';
const DOC_159 = gql`
  mutation UpdatePrice159($sku: String!, $priceCents: Int!) {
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
.panel-159 { padding: 8px; }
</style>
