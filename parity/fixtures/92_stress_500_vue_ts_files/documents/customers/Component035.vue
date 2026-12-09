<template>
  <section class="panel-035">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: customers, component #035
const title = 'Panel 035';
const DOC_035 = gql`
  mutation UpdatePrice035($sku: String!, $priceCents: Int!) {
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
.panel-035 { padding: 8px; }
</style>
