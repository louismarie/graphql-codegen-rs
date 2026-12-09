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

export type AppliedStockChange = {
  __typename?: 'AppliedStockChange';
  available: Scalars['Int']['output'];
  sku: Scalars['String']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  applyStockChanges: Array<StockChangeResult>;
};


export type MutationApplyStockChangesArgs = {
  changes: Array<StockChange>;
};

export type Query = {
  __typename?: 'Query';
  inventoryCount?: Maybe<Scalars['Int']['output']>;
};


export type QueryInventoryCountArgs = {
  sku: Scalars['String']['input'];
};

export type RejectedStockChange = {
  __typename?: 'RejectedStockChange';
  message: Scalars['String']['output'];
  sku: Scalars['String']['output'];
};

export type StockChange = {
  reason?: StockChangeReason;
  sku: Scalars['String']['input'];
  units: Scalars['Int']['input'];
};

export enum StockChangeReason {
  Counted = 'COUNTED',
  Damaged = 'DAMAGED',
  Received = 'RECEIVED'
}

export type StockChangeResult = AppliedStockChange | RejectedStockChange;
