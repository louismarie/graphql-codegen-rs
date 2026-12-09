<template>
  <section class="panel-115">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: customers, component #115
const title = 'Panel 115';
const DOC_115 = gql`
  mutation UpdatePrice115($sku: String!, $priceCents: Int!) {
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
.panel-115 { padding: 8px; }
</style>
