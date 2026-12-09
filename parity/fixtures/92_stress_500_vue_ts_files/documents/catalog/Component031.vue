<template>
  <section class="panel-031">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: catalog, component #031
const title = 'Panel 031';
const DOC_031 = gql`
  mutation UpdatePrice031($sku: String!, $priceCents: Int!) {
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
.panel-031 { padding: 8px; }
</style>
