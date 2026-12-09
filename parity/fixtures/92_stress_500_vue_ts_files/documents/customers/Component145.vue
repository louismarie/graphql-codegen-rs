<template>
  <section class="panel-145">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: customers, component #145
const title = 'Panel 145';
const DOC_145 = gql`
  query ListOrders145($filter: SearchFilter) {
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
.panel-145 { padding: 8px; }
</style>
