<template>
  <section class="panel-053">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: billing, component #053
const title = 'Panel 053';
const DOC_053 = gql`
  query ListOrders053($filter: SearchFilter) {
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
.panel-053 { padding: 8px; }
</style>
