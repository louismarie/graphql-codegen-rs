<template><div /></template>
<script setup lang="ts">
import gql from 'graphql-tag';

const ENROLLMENTS = gql`
  query ListEnrollments {
    enrollments {
      id
      course {
        ...CourseBrief
      }
    }
  }
`;
</script>
