import type { ResultOf, VariablesOf } from "@graphql-typed-document-node/core";
import { graphql, useFragment, makeFragmentData, type FragmentType } from "./index";

const UserSummaryFragment = graphql(`
  fragment UserSummary on User {
    id
    name
    role
  }
`);

const GetUserQuery = graphql(`
  query GetUser($id: ID!) {
    user(id: $id) {
      ...UserSummary
      createdAt
    }
  }
`);

type GetUserResult = ResultOf<typeof GetUserQuery>;
type GetUserVars = VariablesOf<typeof GetUserQuery>;

const vars: GetUserVars = { id: "user_1" };
void vars;

function renderUser(
  userFrag: FragmentType<typeof UserSummaryFragment>,
  result: GetUserResult,
): string {
  const unmasked = useFragment(UserSummaryFragment, userFrag);
  const id: string = unmasked.id;
  const role: "ADMIN" | "MEMBER" | "VIEWER" = unmasked.role;
  const createdAt: string | undefined = result.user?.createdAt;
  return id + role + (createdAt ?? "");
}

const masked = makeFragmentData(
  { id: "1", name: "Ada", role: "ADMIN" },
  UserSummaryFragment,
);
void renderUser(masked, { user: { ...masked, createdAt: "2026-01-01T00:00:00Z" } });
