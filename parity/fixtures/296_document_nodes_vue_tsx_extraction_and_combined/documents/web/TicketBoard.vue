<template>
  <section />
</template>
<script setup lang="ts">
import gql from 'graphql-tag';

const LIST_TICKETS = gql`
  query ListTickets {
    tickets {
      ...TicketCore
    }
  }
`;
</script>
