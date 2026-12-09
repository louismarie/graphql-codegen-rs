<template>
  <section class="panel-211">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: catalog, component #211
const title = 'Panel 211';
const DOC_211 = gql`
  mutation UpdatePrice211($sku: String!, $priceCents: Int!) {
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
.panel-211 { padding: 8px; }
</style>
