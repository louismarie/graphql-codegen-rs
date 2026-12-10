<script setup lang="ts">
import { gql } from 'graphql-tag';
const Q2 = gql`query D2GetEp($t: ModelTargetInput!) { endpoint(target: $t) { ...EpCore tokensProcessed } }`;
</script>
<template><div /></template>
