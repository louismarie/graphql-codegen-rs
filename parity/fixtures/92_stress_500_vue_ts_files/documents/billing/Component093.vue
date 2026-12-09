<template>
  <section class="panel-093">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: billing, component #093
const title = 'Panel 093';
const DOC_093 = gql`
  query ListOrders093($filter: SearchFilter) {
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
.panel-093 { padding: 8px; }
</style>
