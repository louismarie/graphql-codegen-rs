<template><ul /></template>
<script setup lang="ts">
import { gql } from 'graphql-tag';
const LIST_ORDERS = gql`
  query ListOrdersByStatus($status: OrderStatus) {
    orders(status: $status) {
      ...OrderSummary
    }
  }
`;
const PLACE_ORDER = gql`
  mutation PlaceNewOrder($itemIds: [ID!]!) {
    placeOrder(itemIds: $itemIds) {
      ...OrderSummary
    }
  }
`;
void LIST_ORDERS;
void PLACE_ORDER;
</script>
