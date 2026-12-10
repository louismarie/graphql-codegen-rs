import gql from 'graphql-tag';
export const AuthorBrief = gql`
    fragment AuthorBrief on Author {
  id
  name
}
    `;
export const ArticleCard = gql`
    fragment ArticleCard on Article {
  id
  title
  author {
    ...AuthorBrief
  }
}
    `;
export const FetchArticle = gql`
    query FetchArticle($id: ID!) {
  article(id: $id) {
    ...ArticleCard
  }
}
    ${ArticleCard}
${AuthorBrief}`;
export const PublishArticle = gql`
    mutation PublishArticle($input: PublishArticleInput!) {
  publishArticle(input: $input) {
    ...ArticleCard
  }
}
    ${ArticleCard}
${AuthorBrief}`;
export const OnArticlePublished = gql`
    subscription OnArticlePublished {
  articlePublished {
    ...ArticleCard
  }
}
    ${ArticleCard}
${AuthorBrief}`;