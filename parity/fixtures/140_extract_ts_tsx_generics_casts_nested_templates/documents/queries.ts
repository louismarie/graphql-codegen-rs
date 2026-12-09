export const Q1 = gql<Record<string, (x: number) => boolean>>(`
  query GenericGqlCall($id: ID!) {
    user(id: $id) {
      id
      name
    }
  }
` as const);

export const Q2 = graphql<Array<string>, { flag: boolean }>(`
  query GenericGraphqlCall {
    users {
      id
      active
    }
  }
`);

export const Q3 = gql<{ ok: boolean }>`
  query GenericTaggedGql {
    users {
      id
    }
  }
`;

export const Q4 = (/* GraphQL */ `
  query ParenCommentAsConst {
    users {
      name
    }
  }
`) as const;

export const IGNORED_BARE_AS_CONST = /* GraphQL */ `
  query IgnoredBareAsConst {
    users { id }
  }
` as const;

export const IGNORED_CALL_AS_STRING = gql(`
  query IgnoredCallAsString {
    users { id }
  }
` as string);

export const NOT_GQL_FAKE_1 = `outer ${`inner ${1 + 2} gql\`query Fake1 { users { id } }\``} end`;
export const NOT_GQL_FAKE_2 = `outer ${"/* GraphQL */ `query Fake2 { users { id } }`"} end`;
