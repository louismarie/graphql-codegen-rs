import { OrderState, Severity, Priority } from './types';
import type { ListTicketsQuery, ListTicketsQueryVariables } from './operations';

export const stateValue: OrderState = OrderState.Paid;
export const severityValue: Severity = Severity.High;
export const priorityValue: Priority = Priority.Urgent;
export const vars: ListTicketsQueryVariables = {
  state: 'paid',
  severity: 3,
  priority: Priority.Urgent,
};
export const sampleResult: ListTicketsQuery = {
  tickets: [{ id: '1', state: 'paid', severity: 3, priority: Priority.Urgent }],
};
