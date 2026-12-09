<template>
  <section class="panel-075">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: customers, component #075
const title = 'Panel 075';
const DOC_075 = gql`
  mutation UpdatePrice075($sku: String!, $priceCents: Int!) {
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
.panel-075 { padding: 8px; }
</style>
