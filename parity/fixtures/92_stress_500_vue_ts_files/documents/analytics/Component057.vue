<template>
  <section class="panel-057">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: analytics, component #057
const title = 'Panel 057';
const DOC_057 = gql`
  query ListOrders057($filter: SearchFilter) {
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
.panel-057 { padding: 8px; }
</style>
