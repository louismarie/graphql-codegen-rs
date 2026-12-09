<template>
  <section class="panel-099">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: warehouse, component #099
const title = 'Panel 099';
const DOC_099 = gql`
  mutation UpdatePrice099($sku: String!, $priceCents: Int!) {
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
.panel-099 { padding: 8px; }
</style>
