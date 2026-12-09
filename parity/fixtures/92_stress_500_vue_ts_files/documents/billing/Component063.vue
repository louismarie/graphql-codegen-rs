<template>
  <section class="panel-063">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: billing, component #063
const title = 'Panel 063';
const DOC_063 = gql`
  mutation UpdatePrice063($sku: String!, $priceCents: Int!) {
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
.panel-063 { padding: 8px; }
</style>
