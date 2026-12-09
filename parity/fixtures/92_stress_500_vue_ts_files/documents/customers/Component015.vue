<template>
  <section class="panel-015">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: customers, component #015
const title = 'Panel 015';
const DOC_015 = gql`
  mutation UpdatePrice015($sku: String!, $priceCents: Int!) {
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
.panel-015 { padding: 8px; }
</style>
