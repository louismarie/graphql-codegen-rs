<template>
  <section class="panel-023">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: billing, component #023
const title = 'Panel 023';
const DOC_023 = gql`
  mutation UpdatePrice023($sku: String!, $priceCents: Int!) {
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
.panel-023 { padding: 8px; }
</style>
