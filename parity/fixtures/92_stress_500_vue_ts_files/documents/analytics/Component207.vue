<template>
  <section class="panel-207">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: analytics, component #207
const title = 'Panel 207';
const DOC_207 = gql`
  mutation UpdatePrice207($sku: String!, $priceCents: Int!) {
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
.panel-207 { padding: 8px; }
</style>
