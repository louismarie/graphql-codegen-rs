import { graphql } from './gql';

export const AuthorBadgeFragment = graphql(/* GraphQL */ `
  fragment AuthorBadge on Author {
    id
    handle
    avatarUrl
  }
`);

export const BookCardFragment = graphql(/* GraphQL */ `
  fragment BookCard on Book {
    id
    title
    pages
    author {
      ...AuthorBadge
    }
  }
`);

export const CatalogQuery = graphql(/* GraphQL */ `
  query SearchCatalog($q: String!) {
    catalog(query: $q) {
      __typename
      ... on Author {
        ...AuthorBadge
      }
      ... on Book {
        ...BookCard
      }
    }
  }
`);

export const RenameBookMutation = graphql(/* GraphQL */ `
  mutation RenameBook($id: ID!, $title: String!) {
    renameBook(id: $id, title: $title) {
      ...BookCard
    }
  }
`);
