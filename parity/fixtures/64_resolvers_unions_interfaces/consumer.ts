import type { Resolvers } from './resolvers';

export const resolvers: Resolvers = {
  Node: {
    __resolveType: parent => parent.__typename,
  },
  Taggable: {
    __resolveType: parent => parent.__typename,
  },
  SearchResult: {
    __resolveType: parent => parent.__typename,
  },
  Article: {
    __isTypeOf: obj => obj.__typename === 'Article',
  },
  Query: {
    node: (_parent, { id }) => ({
      __typename: 'Video',
      id,
      durationSeconds: 120,
    }),
    search: () => ({
      items: [
        { __typename: 'Article', id: 'a1', title: 'Rust Codegen', tags: ['rust', 'graphql'] },
        { __typename: 'Author', id: 'u1', handle: 'ada' },
      ],
      featured: { __typename: 'Article', id: 'a1', title: 'Rust Codegen', tags: ['rust'] },
    }),
  },
};
