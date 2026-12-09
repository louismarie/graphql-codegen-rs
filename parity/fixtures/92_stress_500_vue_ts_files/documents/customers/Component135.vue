<template>
  <section class="panel-135">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: customers, component #135
const title = 'Panel 135';
const DOC_135 = gql`
  mutation UpdatePrice135($sku: String!, $priceCents: Int!) {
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
.panel-135 { padding: 8px; }
</style>
