export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  numeric: { input: number; output: number; }
  timestamptz: { input: string; output: string; }
  uuid: { input: string; output: string; }
};

export type Int_comparison_exp = {
  _eq?: InputMaybe<Scalars['Int']['input']>;
  _gt?: InputMaybe<Scalars['Int']['input']>;
  _gte?: InputMaybe<Scalars['Int']['input']>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['Int']['input']>;
  _lte?: InputMaybe<Scalars['Int']['input']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  insert_orders?: Maybe<orders_mutation_response>;
  update_orders?: Maybe<orders_mutation_response>;
};


export type Mutationinsert_ordersArgs = {
  objects: Array<orders_insert_input>;
  on_conflict?: InputMaybe<orders_on_conflict>;
};


export type Mutationupdate_ordersArgs = {
  _set?: InputMaybe<orders_set_input>;
  where: orders_bool_exp;
};

export type Query = {
  __typename?: 'Query';
  orders: Array<orders>;
  orders_aggregate: orders_aggregate;
  orders_by_pk?: Maybe<orders>;
};


export type QueryordersArgs = {
  distinct_on?: InputMaybe<Array<orders_select_column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<orders_order_by>>;
  where?: InputMaybe<orders_bool_exp>;
};


export type Queryorders_aggregateArgs = {
  where?: InputMaybe<orders_bool_exp>;
};


export type Queryorders_by_pkArgs = {
  id: Scalars['uuid']['input'];
};

export type String_comparison_exp = {
  _eq?: InputMaybe<Scalars['String']['input']>;
  _ilike?: InputMaybe<Scalars['String']['input']>;
  _in?: InputMaybe<Array<Scalars['String']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _neq?: InputMaybe<Scalars['String']['input']>;
};

export type Subscription = {
  __typename?: 'Subscription';
  orders: Array<orders>;
  orders_aggregate: orders_aggregate;
};


export type SubscriptionordersArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<orders_order_by>>;
  where?: InputMaybe<orders_bool_exp>;
};


export type Subscriptionorders_aggregateArgs = {
  where?: InputMaybe<orders_bool_exp>;
};

export type customers = {
  __typename?: 'customers';
  email: Scalars['String']['output'];
  id: Scalars['uuid']['output'];
  orders: Array<orders>;
  orders_aggregate: orders_aggregate;
};


export type customersordersArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<orders_order_by>>;
  where?: InputMaybe<orders_bool_exp>;
};


export type customersorders_aggregateArgs = {
  where?: InputMaybe<orders_bool_exp>;
};

export type customers_bool_exp = {
  _and?: InputMaybe<Array<customers_bool_exp>>;
  _not?: InputMaybe<customers_bool_exp>;
  _or?: InputMaybe<Array<customers_bool_exp>>;
  email?: InputMaybe<String_comparison_exp>;
  id?: InputMaybe<uuid_comparison_exp>;
  orders?: InputMaybe<orders_bool_exp>;
};

export type customers_order_by = {
  email?: InputMaybe<order_by>;
  id?: InputMaybe<order_by>;
};

export enum order_by {
  asc = 'asc',
  asc_nulls_first = 'asc_nulls_first',
  asc_nulls_last = 'asc_nulls_last',
  desc = 'desc',
  desc_nulls_first = 'desc_nulls_first',
  desc_nulls_last = 'desc_nulls_last'
}

export type orders = {
  __typename?: 'orders';
  created_at: Scalars['timestamptz']['output'];
  customer: customers;
  customer_id: Scalars['uuid']['output'];
  id: Scalars['uuid']['output'];
  status: Scalars['String']['output'];
  total_cents: Scalars['Int']['output'];
};

export type orders_aggregate = {
  __typename?: 'orders_aggregate';
  aggregate?: Maybe<orders_aggregate_fields>;
  nodes: Array<orders>;
};

export type orders_aggregate_fields = {
  __typename?: 'orders_aggregate_fields';
  avg?: Maybe<orders_avg_fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<orders_max_fields>;
  min?: Maybe<orders_min_fields>;
  sum?: Maybe<orders_sum_fields>;
};


export type orders_aggregate_fieldscountArgs = {
  columns?: InputMaybe<Array<orders_select_column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

export type orders_avg_fields = {
  __typename?: 'orders_avg_fields';
  total_cents?: Maybe<Scalars['Float']['output']>;
};

export type orders_bool_exp = {
  _and?: InputMaybe<Array<orders_bool_exp>>;
  _not?: InputMaybe<orders_bool_exp>;
  _or?: InputMaybe<Array<orders_bool_exp>>;
  created_at?: InputMaybe<timestamptz_comparison_exp>;
  customer?: InputMaybe<customers_bool_exp>;
  customer_id?: InputMaybe<uuid_comparison_exp>;
  id?: InputMaybe<uuid_comparison_exp>;
  status?: InputMaybe<String_comparison_exp>;
  total_cents?: InputMaybe<Int_comparison_exp>;
};

export enum orders_constraint {
  orders_pkey = 'orders_pkey'
}

export type orders_insert_input = {
  customer_id?: InputMaybe<Scalars['uuid']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  total_cents?: InputMaybe<Scalars['Int']['input']>;
};

export type orders_max_fields = {
  __typename?: 'orders_max_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  total_cents?: Maybe<Scalars['Int']['output']>;
};

export type orders_min_fields = {
  __typename?: 'orders_min_fields';
  created_at?: Maybe<Scalars['timestamptz']['output']>;
  total_cents?: Maybe<Scalars['Int']['output']>;
};

export type orders_mutation_response = {
  __typename?: 'orders_mutation_response';
  affected_rows: Scalars['Int']['output'];
  returning: Array<orders>;
};

export type orders_on_conflict = {
  constraint: orders_constraint;
  update_columns?: Array<orders_update_column>;
  where?: InputMaybe<orders_bool_exp>;
};

export type orders_order_by = {
  created_at?: InputMaybe<order_by>;
  customer?: InputMaybe<customers_order_by>;
  id?: InputMaybe<order_by>;
  status?: InputMaybe<order_by>;
  total_cents?: InputMaybe<order_by>;
};

export enum orders_select_column {
  created_at = 'created_at',
  customer_id = 'customer_id',
  id = 'id',
  status = 'status',
  total_cents = 'total_cents'
}

export type orders_set_input = {
  status?: InputMaybe<Scalars['String']['input']>;
  total_cents?: InputMaybe<Scalars['Int']['input']>;
};

export type orders_sum_fields = {
  __typename?: 'orders_sum_fields';
  total_cents?: Maybe<Scalars['Int']['output']>;
};

export enum orders_update_column {
  status = 'status',
  total_cents = 'total_cents'
}

export type timestamptz_comparison_exp = {
  _gte?: InputMaybe<Scalars['timestamptz']['input']>;
  _lte?: InputMaybe<Scalars['timestamptz']['input']>;
};

export type uuid_comparison_exp = {
  _eq?: InputMaybe<Scalars['uuid']['input']>;
  _in?: InputMaybe<Array<Scalars['uuid']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
};
