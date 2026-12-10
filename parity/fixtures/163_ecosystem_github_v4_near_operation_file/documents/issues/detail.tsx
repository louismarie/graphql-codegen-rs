import React from 'react';
import { gql } from 'graphql-tag';

export const ISSUE_DETAIL = gql`
  query GetIssueDetail($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      id
      issue(number: $number) {
        id
        number
        title
        body
        state
        author {
          ...ActorSummary
        }
        comments(first: 20) {
          totalCount
          pageInfo {
            ...RelayPageInfo
          }
          nodes {
            id
            body
            createdAt
            author {
              ...ActorSummary
            }
          }
        }
      }
    }
  }
`;

export const IssueView = () => <div />;
