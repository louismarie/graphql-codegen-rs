<template>
  <section class="panel-079">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: warehouse, component #079
const title = 'Panel 079';
const DOC_079 = gql`
  mutation UpdatePrice079($sku: String!, $priceCents: Int!) {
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
.panel-079 { padding: 8px; }
</style>
