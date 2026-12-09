import React from "react";

export const GET_TASK = graphql<{ id: string }>(`
  query GetTask($id: ID!) {
    task(id: $id) {
      ...TaskCard
      done
    }
  }
` as const);

export function TaskDetail() {
  return <article>{String(GET_TASK)}</article>;
}
