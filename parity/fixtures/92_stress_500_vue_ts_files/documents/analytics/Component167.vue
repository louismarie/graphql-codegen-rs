<template>
  <section class="panel-167">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: analytics, component #167
const title = 'Panel 167';
const DOC_167 = gql`
  mutation UpdatePrice167($sku: String!, $priceCents: Int!) {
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
.panel-167 { padding: 8px; }
</style>
