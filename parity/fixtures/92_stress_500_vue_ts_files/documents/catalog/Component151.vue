<template>
  <section class="panel-151">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: catalog, component #151
const title = 'Panel 151';
const DOC_151 = gql`
  mutation UpdatePrice151($sku: String!, $priceCents: Int!) {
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
.panel-151 { padding: 8px; }
</style>
