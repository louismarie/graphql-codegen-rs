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

export enum DeliverySpeed {
  Express = 'EXPRESS',
  Standard = 'STANDARD'
}

export type Destination = {
  country?: Scalars['String']['input'];
  postalCode?: InputMaybe<Scalars['String']['input']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  requestQuote: ShippingQuote;
};


export type MutationRequestQuoteArgs = {
  input: ShippingQuoteInput;
};

export type Query = {
  __typename?: 'Query';
  supportedCountries: Array<Scalars['String']['output']>;
};

export type ShippingQuote = {
  __typename?: 'ShippingQuote';
  cents: Scalars['Int']['output'];
  speed: DeliverySpeed;
};

export type ShippingQuoteInput = {
  destination?: Destination;
  insured?: InputMaybe<Scalars['Boolean']['input']>;
  reference?: InputMaybe<Scalars['String']['input']>;
  speed?: DeliverySpeed;
  weightsGrams?: Array<Scalars['Int']['input']>;
};
