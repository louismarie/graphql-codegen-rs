<template>
  <section class="panel-097">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: analytics, component #097
const title = 'Panel 097';
const DOC_097 = gql`
  query ListOrders097($filter: SearchFilter) {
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
.panel-097 { padding: 8px; }
</style>
