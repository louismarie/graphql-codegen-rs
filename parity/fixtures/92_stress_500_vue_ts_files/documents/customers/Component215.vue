<template>
  <section class="panel-215">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: customers, component #215
const title = 'Panel 215';
const DOC_215 = gql`
  mutation UpdatePrice215($sku: String!, $priceCents: Int!) {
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
.panel-215 { padding: 8px; }
</style>
