<template>
  <section class="panel-043">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: billing, component #043
const title = 'Panel 043';
const DOC_043 = gql`
  mutation UpdatePrice043($sku: String!, $priceCents: Int!) {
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
.panel-043 { padding: 8px; }
</style>
