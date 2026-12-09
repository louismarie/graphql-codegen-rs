import { Priority } from './enums';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type OrderState =
  | 'cancelled'
  | 'draft'
  | 'paid';

export { Priority };

export type Severity =
  | 3
  | 1
  | 2;

export type ListTicketsQueryVariables = Exact<{
  state?: OrderState | null | undefined;
  severity?: Severity | null | undefined;
  priority?: Priority | null | undefined;
}>;


export type ListTicketsQuery = { tickets: Array<{ id: string, state: OrderState, severity: Severity, priority: Priority }> };
