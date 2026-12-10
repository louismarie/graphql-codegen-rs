<script setup lang="ts">
import { gql } from 'graphql-tag';
const Q2 = gql`query ListActiveAlerts($sev: AlertSeverity) { alerts(severity: $sev) { id serviceName severity thresholdMs } }`;
</script>
<template><div /></template>
