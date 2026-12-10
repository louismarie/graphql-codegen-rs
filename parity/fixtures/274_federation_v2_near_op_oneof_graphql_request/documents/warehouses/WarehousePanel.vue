<template><div /></template>
<script setup lang="ts">
import { gql } from 'graphql-tag';
const FIND_WH = gql`
  query FindWarehouse($lookup: WarehouseLookup!) {
    warehouse(lookup: $lookup) {
      ...WarehouseInfo
    }
  }
`;
void FIND_WH;
</script>
