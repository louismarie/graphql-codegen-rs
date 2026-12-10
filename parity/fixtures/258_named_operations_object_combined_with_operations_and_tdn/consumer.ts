import {
  GqlOps,
  GetTaskDocument,
  ToggleTaskDocument,
  type GetTaskQuery,
} from './named-operations';

const opName: 'GetTask' = GqlOps.Query.GetTask;
const mutName: 'ToggleTask' = GqlOps.Mutation.ToggleTask;
const fragName: 'TaskFields' = GqlOps.Fragment.TaskFields;
const check = (data: GetTaskQuery) => data.task?.title;

export const bundle = { opName, mutName, fragName, GetTaskDocument, ToggleTaskDocument, check };
