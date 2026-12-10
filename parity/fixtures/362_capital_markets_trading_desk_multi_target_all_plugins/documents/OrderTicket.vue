<script setup lang="ts">
import { graphql } from '../gql';
const SubmitM = graphql(/* GraphQL */ `
  mutation SubmitDeskOrder($symbol: String!, $side: Side!, $quantity: Decimal!, $pricing: OrderPriceInput!) {
    submitOrder(symbol: $symbol, side: $side, quantity: $quantity, pricing: $pricing) { ...FillSummary }
  }
`);
</script>
<template><div /></template>
