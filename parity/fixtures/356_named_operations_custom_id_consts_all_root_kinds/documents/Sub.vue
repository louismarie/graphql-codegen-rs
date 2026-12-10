<script setup lang="ts">
import { gql } from 'graphql-tag';
const S = gql`subscription WatchBot($botId: ID!) { botTelemetry(botId: $botId) { id batteryPct speedMps } }`;
</script>
<template><div /></template>
