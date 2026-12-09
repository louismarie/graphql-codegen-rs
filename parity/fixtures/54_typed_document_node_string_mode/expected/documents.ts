import type { DocumentTypeDecoration } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type PointFieldsFragment = { ts: string, value: number };

export type MetricChartQueryVariables = Exact<{
  name: string;
  rangeMinutes?: number | null | undefined;
}>;


export type MetricChartQuery = { series: { name: string, unit: string, points: Array<{ ts: string, value: number }> } | null };

export class TypedDocumentString<TResult, TVariables>
  extends String
  implements DocumentTypeDecoration<TResult, TVariables>
{
  __apiType?: NonNullable<DocumentTypeDecoration<TResult, TVariables>['__apiType']>;
  private value: string;
  public __meta__?: Record<string, any> | undefined;

  constructor(value: string, __meta__?: Record<string, any> | undefined) {
    super(value);
    this.value = value;
    this.__meta__ = __meta__;
  }

  override toString(): string & DocumentTypeDecoration<TResult, TVariables> {
    return this.value;
  }
}
export const PointFieldsFragmentDoc = new TypedDocumentString(`
    fragment PointFields on MetricPoint {
  ts
  value
}
    `, {"fragmentName":"PointFields"}) as unknown as TypedDocumentString<PointFieldsFragment, unknown>;
export const MetricChartDocument = new TypedDocumentString(`
    query MetricChart($name: String!, $rangeMinutes: Int = 30) {
  series(name: $name, rangeMinutes: $rangeMinutes) {
    name
    unit
    points {
      ...PointFields
    }
  }
}
    fragment PointFields on MetricPoint {
  ts
  value
}`) as unknown as TypedDocumentString<MetricChartQuery, MetricChartQueryVariables>;