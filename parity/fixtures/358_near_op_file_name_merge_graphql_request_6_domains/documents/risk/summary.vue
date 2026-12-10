<script setup lang="ts">
import { gql } from 'graphql-tag';
const Q2 = gql`query RiskFills($symbol: String!) { fills(symbol: $symbol, first: 10) { nodes { ...FillRow } } }`;
</script>
<template><div /></template>
