<template>
  <section class="panel-027">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: analytics, component #027
const title = 'Panel 027';
const DOC_027 = gql`
  mutation UpdatePrice027($sku: String!, $priceCents: Int!) {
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
.panel-027 { padding: 8px; }
</style>
