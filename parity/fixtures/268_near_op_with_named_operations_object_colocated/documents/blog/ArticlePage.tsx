import { gql } from 'graphql-tag';
export const GET_ARTICLE = gql`
  query GetArticle($id: ID!) {
    article(id: $id) {
      ...ArticleMeta
      published
    }
  }
`;
