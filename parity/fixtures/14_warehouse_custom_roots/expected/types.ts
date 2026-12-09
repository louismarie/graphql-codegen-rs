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

export type RootMutation = {
  __typename?: 'RootMutation';
  adjustStock: Stock;
};


export type RootMutationAdjustStockArgs = {
  input: StockAdjustment;
};

export type RootQuery = {
  __typename?: 'RootQuery';
  stock?: Maybe<Stock>;
  warehouse?: Maybe<Warehouse>;
};


export type RootQueryStockArgs = {
  sku: Scalars['String']['input'];
  warehouseId: Scalars['ID']['input'];
};


export type RootQueryWarehouseArgs = {
  id: Scalars['ID']['input'];
};

export type Stock = {
  __typename?: 'Stock';
  onHand: Scalars['Int']['output'];
  sku: Scalars['String']['output'];
  warehouse: Warehouse;
};

export type StockAdjustment = {
  delta: Scalars['Int']['input'];
  sku: Scalars['String']['input'];
  warehouseId: Scalars['ID']['input'];
};

export type Warehouse = {
  __typename?: 'Warehouse';
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};
