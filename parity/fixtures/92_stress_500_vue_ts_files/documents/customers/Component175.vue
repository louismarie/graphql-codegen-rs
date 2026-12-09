<template>
  <section class="panel-175">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: customers, component #175
const title = 'Panel 175';
const DOC_175 = gql`
  mutation UpdatePrice175($sku: String!, $priceCents: Int!) {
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
.panel-175 { padding: 8px; }
</style>
