declare module '@acme/graphql-types' {
  export type InputMaybe<T> = T | null;
  export enum TicketPriority {
    High = 'HIGH',
    Low = 'LOW',
    Urgent = 'URGENT',
  }
}
