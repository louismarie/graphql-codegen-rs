<template>
  <section class="panel-101">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: catalog, component #101
const title = 'Panel 101';
const DOC_101 = gql`
  query ListOrders101($filter: SearchFilter) {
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
.panel-101 { padding: 8px; }
</style>
