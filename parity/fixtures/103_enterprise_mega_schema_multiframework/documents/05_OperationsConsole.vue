<template>
  <main class="ops-console">
    <h1>Operations Console</h1>
  </main>
</template>

<script lang="ts">
import { gql } from '@apollo/client/core';

export const ShipmentCardFragment = gql`
  fragment ShipmentCard on Shipment {
    id
    trackingCode
    carrier
    status
    weightGrams
    estimatedArrival
  }
`;

export const LIST_USERS_QUERY = gql`
  query ListUsers($where: user_bool_exp, $orderBy: [user_order_by!], $first: Int, $withOrg: Boolean!) {
    users(where: $where, order_by: $orderBy, first: $first) {
      totalCount
      pageInfo {
        ...PageInfoFields
      }
      edges {
        cursor
        node {
          ...UserBadge
          active
          loginCount
          organization @include(if: $withOrg) {
            ...OrganizationSummary
          }
        }
      }
    }
  }
`;

export const USERS_AGGREGATE_QUERY = gql`
  query UsersAggregate($where: user_bool_exp) {
    users_aggregate(where: $where) {
      aggregate {
        count
        sum {
          loginCount
        }
      }
    }
  }
`;
</script>

<script setup lang="ts">
const ListShipments = gql`
  query ListShipments($where: shipment_bool_exp, $orderBy: [shipment_order_by!], $first: Int) {
    shipments(where: $where, order_by: $orderBy, first: $first) {
      totalCount
      pageInfo {
        ...PageInfoFields
      }
      edges {
        cursor
        node {
          ...ShipmentCard
          order {
            id
            orderNumber
            status
          }
        }
      }
    }
  }
`;

const ShipmentsAggregate = gql`
  query ShipmentsAggregate($where: shipment_bool_exp) {
    shipments_aggregate(where: $where) {
      aggregate {
        count
        sum {
          weightGrams
        }
        avg {
          weightGrams
        }
      }
    }
  }
`;

const ListWebhooks = gql`
  query ListWebhooks($where: webhook_bool_exp, $first: Int) {
    webhooks(where: $where, first: $first) {
      totalCount
      edges {
        cursor
        node {
          ...AuditStamp
          endpointUrl
          enabled
          failureCount
          subscribedEvents
        }
      }
    }
  }
`;

const CreateWebhook = gql`
  mutation CreateEnterpriseWebhook($input: CreateWebhookInput!) {
    createWebhook(input: $input) {
      ...AuditStamp
      endpointUrl
      enabled
      subscribedEvents
    }
  }
`;

const TrackShipment = gql`
  subscription OnShipmentTracked($trackingCode: String!) {
    shipmentTracked(trackingCode: $trackingCode) {
      ...ShipmentCard
    }
  }
`;

void [ListShipments, ShipmentsAggregate, ListWebhooks, CreateWebhook, TrackShipment];
</script>
