<template><div>Member</div></template>
<script setup lang="ts">
import gql from "graphql-tag";
const GET_MEMBER = gql`
  query GetMemberCard($by: MemberLookupOneOf!) {
    member(by: $by) {
      id
      email
      profile {
        ...ProfileBits
      }
    }
  }
`;
</script>
