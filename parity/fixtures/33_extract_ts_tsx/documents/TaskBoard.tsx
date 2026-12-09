import React from "react";

export const BOARD_QUERY = graphql(/* GraphQL */ `
  query TaskBoardView($limit: Int = 5) {
    tasks(limit: $limit) {
      ...TaskCore
      tags
    }
  }
`);

export function TaskBoard() {
  return <div>{BOARD_QUERY ? "ready" : "empty"}</div>;
}
