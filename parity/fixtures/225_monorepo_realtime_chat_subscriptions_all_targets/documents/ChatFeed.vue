<script setup lang="ts">
import { gql } from 'graphql-tag';

const RECENT_LIVE = gql`
  query LiveMessages($roomId: ID!, $limit: Int = 50) @live {
    recentMessages(roomId: $roomId, limit: $limit) {
      id
      text
      author {
        ...ParticipantSummary
      }
    }
  }
`;
</script>
<template><section /></template>
