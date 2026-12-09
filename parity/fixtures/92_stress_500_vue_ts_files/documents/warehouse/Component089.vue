<template>
  <section class="panel-089">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: warehouse, component #089
const title = 'Panel 089';
const DOC_089 = gql`
  query ListOrders089($filter: SearchFilter) {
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
.panel-089 { padding: 8px; }
</style>
