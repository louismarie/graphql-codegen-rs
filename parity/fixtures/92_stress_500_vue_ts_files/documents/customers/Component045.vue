<template>
  <section class="panel-045">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: customers, component #045
const title = 'Panel 045';
const DOC_045 = gql`
  query ListOrders045($filter: SearchFilter) {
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
.panel-045 { padding: 8px; }
</style>
