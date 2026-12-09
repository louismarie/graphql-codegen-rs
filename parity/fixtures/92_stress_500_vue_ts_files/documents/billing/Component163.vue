<template>
  <section class="panel-163">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: billing, component #163
const title = 'Panel 163';
const DOC_163 = gql`
  mutation UpdatePrice163($sku: String!, $priceCents: Int!) {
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
.panel-163 { padding: 8px; }
</style>
