<template>
  <section class="panel-025">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: customers, component #025
const title = 'Panel 025';
const DOC_025 = gql`
  query ListOrders025($filter: SearchFilter) {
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
.panel-025 { padding: 8px; }
</style>
