<template>
  <section class="panel-203">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: billing, component #203
const title = 'Panel 203';
const DOC_203 = gql`
  mutation UpdatePrice203($sku: String!, $priceCents: Int!) {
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
.panel-203 { padding: 8px; }
</style>
