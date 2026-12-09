<template>
  <section class="panel-165">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: customers, component #165
const title = 'Panel 165';
const DOC_165 = gql`
  query ListOrders165($filter: SearchFilter) {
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
.panel-165 { padding: 8px; }
</style>
