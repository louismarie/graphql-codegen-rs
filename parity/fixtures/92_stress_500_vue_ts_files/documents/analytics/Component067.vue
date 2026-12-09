<template>
  <section class="panel-067">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: analytics, component #067
const title = 'Panel 067';
const DOC_067 = gql`
  mutation UpdatePrice067($sku: String!, $priceCents: Int!) {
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
.panel-067 { padding: 8px; }
</style>
