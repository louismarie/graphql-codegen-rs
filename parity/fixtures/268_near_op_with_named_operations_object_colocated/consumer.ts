import { FileOps as ArticleOps } from './blog/__generated__/ArticlePage.generated';
import { FileOps as PublishOps } from './blog/__generated__/PublishButton.generated';
import { FileOps as FragOps } from './shared/__generated__/article.generated';

const q: 'GetArticle' = ArticleOps.Query.GetArticle;
const m: 'PublishArticle' = PublishOps.Mutation.PublishArticle;
const f: 'ArticleMeta' = FragOps.Fragment.ArticleMeta;

export const all = [q, m, f] as const;
