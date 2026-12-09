<template>
  <section class="panel-217">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: analytics, component #217
const title = 'Panel 217';
const DOC_217 = gql`
  query ListOrders217($filter: SearchFilter) {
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
.panel-217 { padding: 8px; }
</style>
