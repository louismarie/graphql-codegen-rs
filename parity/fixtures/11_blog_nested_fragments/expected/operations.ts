/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AvatarFieldsFragment = { url: string, alt: string | null };

export type AuthorBylineFragment = { name: string, avatar: { url: string, alt: string | null } | null };

export type ArticlePreviewFragment = { id: string, headline: string, summary: string | null, author: { name: string, avatar: { url: string, alt: string | null } | null } };

export type ReadArticleQueryVariables = Exact<{
  slug: string;
}>;


export type ReadArticleQuery = { article: { id: string, headline: string, summary: string | null, author: { name: string, avatar: { url: string, alt: string | null } | null } } | null };
