<template>
  <section class="panel-195">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: customers, component #195
const title = 'Panel 195';
const DOC_195 = gql`
  mutation UpdatePrice195($sku: String!, $priceCents: Int!) {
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
.panel-195 { padding: 8px; }
</style>
