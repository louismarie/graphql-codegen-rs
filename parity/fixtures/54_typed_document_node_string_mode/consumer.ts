import type { ResultOf, VariablesOf } from '@graphql-typed-document-node/core';
import { MetricChartDocument, PointFieldsFragmentDoc } from './documents';

export function checkStringDocument() {
  const queryText: string = MetricChartDocument.toString();
  const fragText: string = PointFieldsFragmentDoc.toString();
  type Res = ResultOf<typeof MetricChartDocument>;
  type Vars = VariablesOf<typeof MetricChartDocument>;
  const vars: Vars = { name: 'cpu.usage', rangeMinutes: 15 };
  const sample: Res = {
    series: {
      name: 'cpu.usage',
      unit: 'percent',
      points: [{ ts: '2026-01-01T00:00:00Z', value: 42.5 }],
    },
  };
  return { queryText, fragText, vars, sample };
}
