<template>
  <section class="panel-011">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: catalog, component #011
const title = 'Panel 011';
const DOC_011 = gql`
  mutation UpdatePrice011($sku: String!, $priceCents: Int!) {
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
.panel-011 { padding: 8px; }
</style>
