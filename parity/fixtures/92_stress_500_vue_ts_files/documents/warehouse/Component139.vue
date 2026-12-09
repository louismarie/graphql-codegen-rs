<template>
  <section class="panel-139">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: warehouse, component #139
const title = 'Panel 139';
const DOC_139 = gql`
  mutation UpdatePrice139($sku: String!, $priceCents: Int!) {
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
.panel-139 { padding: 8px; }
</style>
