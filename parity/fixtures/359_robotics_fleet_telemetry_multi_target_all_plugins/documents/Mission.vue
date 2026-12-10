<script setup lang="ts">
import { graphql } from '../gql';
const AssignM = graphql(/* GraphQL */ `
  mutation AssignBotMission($botId: ID!, $target: MissionTargetInput!) {
    assignMission(botId: $botId, target: $target) { ...BotBadge }
  }
`);
</script>
<template><div /></template>
