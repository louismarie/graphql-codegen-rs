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

export type Query = {
  __typename?: 'Query';
  shipping_quotes: Array<ShippingQuoteV2>;
};


export type QueryShippingQuotesArgs = {
  tier?: InputMaybe<ShippingTier>;
};

export type ShippingQuoteV2 = {
  __typename?: 'shipping_quote_v2';
  id: Scalars['ID']['output'];
  tier: ShippingTier;
};

export enum ShippingTier {
  ECONOMY_GROUND = 'economy_ground',
  NEXT_DAY = 'next_day',
  SAME_DAY = 'same_day'
}
