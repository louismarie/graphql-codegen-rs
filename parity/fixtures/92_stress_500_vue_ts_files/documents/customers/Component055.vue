<template>
  <section class="panel-055">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: customers, component #055
const title = 'Panel 055';
const DOC_055 = gql`
  mutation UpdatePrice055($sku: String!, $priceCents: Int!) {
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
.panel-055 { padding: 8px; }
</style>
