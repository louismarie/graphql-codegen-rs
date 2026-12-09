<template>
  <section class="panel-131">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: catalog, component #131
const title = 'Panel 131';
const DOC_131 = gql`
  mutation UpdatePrice131($sku: String!, $priceCents: Int!) {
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
.panel-131 { padding: 8px; }
</style>
