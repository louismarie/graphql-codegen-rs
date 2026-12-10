import type { StrictTypedTypePolicies } from './apollo-helpers';
import { ListBindingsAst, RevokeBindingAst } from './document-nodes';
import { IamOps } from './named-operations';
import possibleTypes from './possibleTypes';

export const iamPolicies: StrictTypedTypePolicies = {
  HumanUser: { keyFields: ['id'] },
  PageInfo: { keyFields: false },
  PolicyBinding: { keyFields: ['id'] },
  PolicyBindingConnection: { keyFields: false },
  PolicyBindingEdge: { keyFields: ['cursor'] },
  Principal: { keyFields: ['id'] },
  ServiceAccount: { keyFields: ['id', 'clientId'] },
};
export const verify = [
  IamOps.Query.ListBindings,
  ListBindingsAst.kind,
  RevokeBindingAst.kind,
  possibleTypes.possibleTypes.Principal,
] as const;
