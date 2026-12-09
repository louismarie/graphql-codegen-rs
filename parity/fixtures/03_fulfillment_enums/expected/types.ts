export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type Fulfillment = {
  __typename?: 'Fulfillment';
  reference: Scalars['ID']['output'];
  status: Status;
};

export type Query = {
  __typename?: 'Query';
  fulfillments: Array<Fulfillment>;
};


export type QueryFulfillmentsArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
  status?: InputMaybe<Status>;
};

/** Lifecycle of a fulfillment request. */
export enum Status {
  /** Ready to be picked. */
  Active = 'ACTIVE',
  /** Items are being picked. */
  InProgress = 'IN_PROGRESS',
  /**
   * Retained for older shipment records.
   * @deprecated Use SHIPPED.
   */
  Sent = 'SENT',
  Shipped = 'SHIPPED'
}
