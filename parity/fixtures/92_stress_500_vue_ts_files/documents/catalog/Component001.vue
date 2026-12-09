<template>
  <section class="panel-001">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: catalog, component #001
const title = 'Panel 001';
const DOC_001 = gql`
  query ListOrders001($filter: SearchFilter) {
    orders(filter: $filter) {
      id
      code
      status
      customer {
        id
        name
      }
      lines {
        id
        quantity
        product {
          sku
          title
          priceCents
        }
      }
    }
  }
`;
</script>

<style scoped>
.panel-001 { padding: 8px; }
</style>
