<template>
  <section class="panel-051">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: catalog, component #051
const title = 'Panel 051';
const DOC_051 = gql`
  mutation UpdatePrice051($sku: String!, $priceCents: Int!) {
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
.panel-051 { padding: 8px; }
</style>
