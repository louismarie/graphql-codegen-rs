import React from 'react';
import { graphql } from 'gql-tag';

export const ProjectRowFragment = graphql(`
  fragment ProjectRow on Project {
    ...AuditStamp
    code
    name
    status
    budgetCents
    spentCents
    lead {
      ...UserBadge
    }
  }
`);

export const GlobalSearchQuery = graphql(`
  query GlobalSearch($query: String!, $limit: Int = 15) {
    search(query: $query, limit: $limit) {
      ...SearchHitFields
    }
  }
`);

export const ListProductsQuery = graphql(`
  query ListProducts($where: product_bool_exp, $orderBy: [product_order_by!], $first: Int) {
    products(where: $where, order_by: $orderBy, first: $first) {
      totalCount
      pageInfo {
        ...PageInfoFields
      }
      edges {
        cursor
        node {
          ...ProductSummary
          attributes
        }
      }
    }
  }
`);

export const ProductsAggregateQuery = graphql(`
  query ProductsAggregate($where: product_bool_exp) {
    products_aggregate(where: $where) {
      aggregate {
        count
        sum {
          stockCount
        }
        avg {
          stockCount
        }
      }
      nodes {
        ...ProductSummary
      }
    }
  }
`);

export const ListProjectsQuery = graphql(`
  query ListProjects($where: project_bool_exp, $orderBy: [project_order_by!], $first: Int) {
    projects(where: $where, order_by: $orderBy, first: $first) {
      totalCount
      pageInfo {
        ...PageInfoFields
      }
      edges {
        cursor
        node {
          ...ProjectRow
        }
      }
    }
  }
`);

export const ProjectsAggregateQuery = graphql(`
  query ProjectsAggregate($where: project_bool_exp) {
    projects_aggregate(where: $where) {
      aggregate {
        count
        sum {
          budgetCents
          spentCents
        }
        avg {
          budgetCents
        }
      }
    }
  }
`);

export const ProjectTimelineQuery = graphql(`
  query GetProjectTimeline($projectId: ID!, $limit: Int = 20) {
    timeline(projectId: $projectId, limit: $limit) {
      ...TimelineItemFields
    }
  }
`);

export const TimelineSubscription = graphql(`
  subscription OnTimelineEvent($projectId: ID!) {
    timelineEventAdded(projectId: $projectId) {
      ...TimelineItemFields
    }
  }
`);

export function CatalogDashboard() {
  return <section className="catalog">Catalog Dashboard</section>;
}
