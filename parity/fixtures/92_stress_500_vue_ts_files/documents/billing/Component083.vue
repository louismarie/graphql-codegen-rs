<template>
  <section class="panel-083">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: billing, component #083
const title = 'Panel 083';
const DOC_083 = gql`
  mutation UpdatePrice083($sku: String!, $priceCents: Int!) {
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
.panel-083 { padding: 8px; }
</style>
