<template>
  <section class="panel-223">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: billing, component #223
const title = 'Panel 223';
const DOC_223 = gql`
  mutation UpdatePrice223($sku: String!, $priceCents: Int!) {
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
.panel-223 { padding: 8px; }
</style>
