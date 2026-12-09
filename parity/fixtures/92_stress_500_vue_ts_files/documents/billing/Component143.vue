<template>
  <section class="panel-143">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: billing, component #143
const title = 'Panel 143';
const DOC_143 = gql`
  mutation UpdatePrice143($sku: String!, $priceCents: Int!) {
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
.panel-143 { padding: 8px; }
</style>
