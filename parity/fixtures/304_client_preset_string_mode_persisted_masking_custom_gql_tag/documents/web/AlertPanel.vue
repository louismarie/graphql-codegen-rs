<template><aside /></template>
<script setup lang="ts">
import { gql } from '../gql';

const CRITICAL = gql(`
  query CriticalAlerts {
    alerts(level: CRITICAL) {
      ...AlertBadge
    }
  }
`);
</script>
