<template><div /></template>
<script setup lang="ts">
import { gql } from 'graphql-tag';
const LIST_TICKETS = gql`
  query ListTickets($priority: TicketPriority) {
    tickets(priority: $priority) {
      ...TicketCore
    }
  }
`;
void LIST_TICKETS;
</script>
