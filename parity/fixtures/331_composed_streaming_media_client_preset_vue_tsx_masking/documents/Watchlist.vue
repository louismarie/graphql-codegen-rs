<script setup lang="ts">
import { graphql } from '../gql';
const WatchlistQuery = graphql`
  query LoadWatchlist($id: ID!) {
    viewer(id: $id) {
      id
      username
      watchlist { ...MediaTile }
    }
  }
`;
</script>
<template><div /></template>
