<template>
  <section class="panel-227">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: analytics, component #227
const title = 'Panel 227';
const DOC_227 = gql`
  mutation UpdatePrice227($sku: String!, $priceCents: Int!) {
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
.panel-227 { padding: 8px; }
</style>
