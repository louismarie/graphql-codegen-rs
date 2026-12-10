import type { DocumentNode } from 'graphql';
import {
  AuthorBrief,
  ArticleCard,
  FetchArticle,
  PublishArticle,
  OnArticlePublished,
} from './document-nodes';

export const allDocs: readonly DocumentNode[] = [
  AuthorBrief,
  ArticleCard,
  FetchArticle,
  PublishArticle,
  OnArticlePublished,
];
