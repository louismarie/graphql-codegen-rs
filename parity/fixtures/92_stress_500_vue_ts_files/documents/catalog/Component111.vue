<template>
  <section class="panel-111">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: catalog, component #111
const title = 'Panel 111';
const DOC_111 = gql`
  mutation UpdatePrice111($sku: String!, $priceCents: Int!) {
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
.panel-111 { padding: 8px; }
</style>
