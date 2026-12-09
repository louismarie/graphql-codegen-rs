<template>
  <section class="panel-047">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: analytics, component #047
const title = 'Panel 047';
const DOC_047 = gql`
  mutation UpdatePrice047($sku: String!, $priceCents: Int!) {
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
.panel-047 { padding: 8px; }
</style>
