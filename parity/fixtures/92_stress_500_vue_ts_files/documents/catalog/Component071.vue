<template>
  <section class="panel-071">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: catalog, component #071
const title = 'Panel 071';
const DOC_071 = gql`
  mutation UpdatePrice071($sku: String!, $priceCents: Int!) {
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
.panel-071 { padding: 8px; }
</style>
