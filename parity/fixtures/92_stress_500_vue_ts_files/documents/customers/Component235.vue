<template>
  <section class="panel-235">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: customers, component #235
const title = 'Panel 235';
const DOC_235 = gql`
  mutation UpdatePrice235($sku: String!, $priceCents: Int!) {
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
.panel-235 { padding: 8px; }
</style>
