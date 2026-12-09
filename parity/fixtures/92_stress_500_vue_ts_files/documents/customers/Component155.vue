<template>
  <section class="panel-155">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: customers, component #155
const title = 'Panel 155';
const DOC_155 = gql`
  mutation UpdatePrice155($sku: String!, $priceCents: Int!) {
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
.panel-155 { padding: 8px; }
</style>
