import { DocumentNode } from 'graphql';
import { gql } from './gql-tag';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
type TaskRow = { id: string, done: boolean };

type AllTasksVariables = Exact<{ [key: string]: never; }>;


type AllTasksData = { tasks: Array<{ id: string, done: boolean }> };

type ToggleTaskVariables = Exact<{
  id: string | number;
}>;


type ToggleTaskData = { toggleTask: { id: string, done: boolean } };

export const Frag_TaskRow = gql`
    fragment TaskRow on Task {
  id
  done
}
    `;
 const Doc_AllTasks_Gql = gql`
    query AllTasks {
  tasks {
    ...TaskRow
  }
}
    ${Frag_TaskRow}`;
 const Doc_ToggleTask_Gql = gql`
    mutation ToggleTask($id: ID!) {
  toggleTask(id: $id) {
    ...TaskRow
  }
}
    ${Frag_TaskRow}`;
export type Requester<C = {}> = <R, V>(doc: DocumentNode, vars?: V, options?: C) => Promise<R> | AsyncIterable<R>
export function getSdk<C>(requester: Requester<C>) {
  return {
    AllTasks(variables?: AllTasksVariables, options?: C): Promise<AllTasksData> {
      return requester<AllTasksData, AllTasksVariables>(Doc_AllTasks_Gql, variables, options) as Promise<AllTasksData>;
    },
    ToggleTask(variables: ToggleTaskVariables, options?: C): Promise<ToggleTaskData> {
      return requester<ToggleTaskData, ToggleTaskVariables>(Doc_ToggleTask_Gql, variables, options) as Promise<ToggleTaskData>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;