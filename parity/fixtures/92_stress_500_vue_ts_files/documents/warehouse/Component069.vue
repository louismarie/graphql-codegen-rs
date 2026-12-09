<template>
  <section class="panel-069">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: warehouse, component #069
const title = 'Panel 069';
const DOC_069 = gql`
  query ListOrders069($filter: SearchFilter) {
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
.panel-069 { padding: 8px; }
</style>
