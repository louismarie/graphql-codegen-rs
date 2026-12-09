<template>
  <section class="panel-107">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: analytics, component #107
const title = 'Panel 107';
const DOC_107 = gql`
  mutation UpdatePrice107($sku: String!, $priceCents: Int!) {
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
.panel-107 { padding: 8px; }
</style>
