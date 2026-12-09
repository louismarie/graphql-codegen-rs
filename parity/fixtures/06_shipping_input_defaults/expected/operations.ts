/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type DeliverySpeed =
  | 'EXPRESS'
  | 'STANDARD';

export type Destination = {
  country?: string;
  postalCode?: string | null | undefined;
};

export type ShippingQuoteInput = {
  destination?: Destination;
  insured?: boolean | null | undefined;
  reference?: string | null | undefined;
  speed?: DeliverySpeed;
  weightsGrams?: Array<number>;
};

export type QuoteShippingMutationVariables = Exact<{
  input?: ShippingQuoteInput;
}>;


export type QuoteShippingMutation = { requestQuote: { cents: number, speed: DeliverySpeed } };
