import { gql } from 'graphql-tag';

export const SHARED_TAGS = gql`
  fragment SharedTags on Deployment {
    tags {
      id
      label
    }
  }
`;

export const OWNER_BADGE = gql`
  fragment OwnerBadge on Owner {
    id
    displayName
    avatarUrl
  }
`;
