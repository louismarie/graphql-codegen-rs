<template>
  <section class="panel-231">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: catalog, component #231
const title = 'Panel 231';
const DOC_231 = gql`
  mutation UpdatePrice231($sku: String!, $priceCents: Int!) {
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
.panel-231 { padding: 8px; }
</style>
