<template>
  <section class="panel-171">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: catalog, component #171
const title = 'Panel 171';
const DOC_171 = gql`
  mutation UpdatePrice171($sku: String!, $priceCents: Int!) {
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
.panel-171 { padding: 8px; }
</style>
