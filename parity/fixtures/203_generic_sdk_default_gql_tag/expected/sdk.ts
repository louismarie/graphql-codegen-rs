import { DocumentNode } from 'graphql';
import gql from 'graphql-tag';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type CreatePostInput = {
  body: string;
  tags?: Array<string> | null | undefined;
  title: string;
};

export type AuthorBadgeFragment = { id: string, name: string };

export type PostDetailFragment = { id: string, title: string, body: string, publishedAt: string | null, author: { id: string, name: string } };

export type GetPostQueryVariables = Exact<{
  id: string | number;
}>;


export type GetPostQuery = { post: { id: string, title: string, body: string, publishedAt: string | null, author: { id: string, name: string } } | null };

export type ListPostsQueryVariables = Exact<{
  limit?: number | null | undefined;
  tag?: string | null | undefined;
}>;


export type ListPostsQuery = { posts: Array<{ id: string, title: string, author: { id: string, name: string } }> };

export type CreatePostMutationVariables = Exact<{
  input: CreatePostInput;
}>;


export type CreatePostMutation = { createPost: { id: string, title: string, body: string, publishedAt: string | null, author: { id: string, name: string } } };

export const AuthorBadgeFragmentDoc = gql`
    fragment AuthorBadge on Author {
  id
  name
}
    `;
export const PostDetailFragmentDoc = gql`
    fragment PostDetail on Post {
  id
  title
  body
  publishedAt
  author {
    ...AuthorBadge
  }
}
    `;
export const GetPostDocument = gql`
    query GetPost($id: ID!) {
  post(id: $id) {
    ...PostDetail
  }
}
    ${PostDetailFragmentDoc}
${AuthorBadgeFragmentDoc}`;
export const ListPostsDocument = gql`
    query ListPosts($limit: Int = 20, $tag: String) {
  posts(limit: $limit, tag: $tag) {
    id
    title
    author {
      ...AuthorBadge
    }
  }
}
    ${AuthorBadgeFragmentDoc}`;
export const CreatePostDocument = gql`
    mutation CreatePost($input: CreatePostInput!) {
  createPost(input: $input) {
    ...PostDetail
  }
}
    ${PostDetailFragmentDoc}
${AuthorBadgeFragmentDoc}`;
export type Requester<C = {}> = <R, V>(doc: DocumentNode, vars?: V, options?: C) => Promise<R> | AsyncIterable<R>
export function getSdk<C>(requester: Requester<C>) {
  return {
    GetPost(variables: GetPostQueryVariables, options?: C): Promise<GetPostQuery> {
      return requester<GetPostQuery, GetPostQueryVariables>(GetPostDocument, variables, options) as Promise<GetPostQuery>;
    },
    ListPosts(variables?: ListPostsQueryVariables, options?: C): Promise<ListPostsQuery> {
      return requester<ListPostsQuery, ListPostsQueryVariables>(ListPostsDocument, variables, options) as Promise<ListPostsQuery>;
    },
    CreatePost(variables: CreatePostMutationVariables, options?: C): Promise<CreatePostMutation> {
      return requester<CreatePostMutation, CreatePostMutationVariables>(CreatePostDocument, variables, options) as Promise<CreatePostMutation>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;