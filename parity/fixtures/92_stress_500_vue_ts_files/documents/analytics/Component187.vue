<template>
  <section class="panel-187">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: analytics, component #187
const title = 'Panel 187';
const DOC_187 = gql`
  mutation UpdatePrice187($sku: String!, $priceCents: Int!) {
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
.panel-187 { padding: 8px; }
</style>
