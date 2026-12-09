<template>
  <section class="panel-183">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: billing, component #183
const title = 'Panel 183';
const DOC_183 = gql`
  mutation UpdatePrice183($sku: String!, $priceCents: Int!) {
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
.panel-183 { padding: 8px; }
</style>
