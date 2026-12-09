<template>
  <section class="panel-073">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: billing, component #073
const title = 'Panel 073';
const DOC_073 = gql`
  query ListOrders073($filter: SearchFilter) {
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
.panel-073 { padding: 8px; }
</style>
