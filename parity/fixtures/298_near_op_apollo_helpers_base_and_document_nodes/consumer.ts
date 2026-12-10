import type { TypedTypePolicies } from './schema-types';
import {
  GetDeploymentDocument,
  namedOperations as getNamed,
} from './dashboard/__generated__/get-deployment.generated';
import {
  ListRecentDeploymentsDocument,
  namedOperations as listNamed,
} from './dashboard/__generated__/list-deployments.generated';

export const policies: TypedTypePolicies = {
  Deployment: { keyFields: ['id'] },
  Query: { keyFields: false },
};
export const names = [getNamed.Query.GetDeployment, listNamed.Query.ListRecentDeployments] as const;
export const docs = [GetDeploymentDocument, ListRecentDeploymentsDocument] as const;
