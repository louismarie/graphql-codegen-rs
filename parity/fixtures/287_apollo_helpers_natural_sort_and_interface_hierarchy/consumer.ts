import type { StrictTypedTypePolicies } from './apollo-helpers';

export const metricPolicies: StrictTypedTypePolicies = {
  Entity: { keyFields: ['id'] },
  Metric1: { keyFields: ['id'] },
  Metric2: { keyFields: ['id'] },
  Metric10: { keyFields: ['id'] },
  Timestamped: { keyFields: ['id'] },
};
