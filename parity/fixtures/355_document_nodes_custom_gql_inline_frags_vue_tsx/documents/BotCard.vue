<script setup lang="ts" generic="T extends { id: string }">
import { gql } from 'graphql-tag';
const FRAME_FRAG = gql`fragment FrameData on TelemetryFrame { id batteryPct speedMps recordedAt }`;
const BOT_FRAG = gql`fragment BotFull on AutonomousBot { id callsign role batteryPct frames(limit: 5) { ...FrameData } }`;
</script>
<template><div /></template>
