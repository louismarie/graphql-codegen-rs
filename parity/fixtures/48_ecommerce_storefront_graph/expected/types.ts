export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: string; output: string; }
  Decimal: { input: string; output: string; }
  HTML: { input: string; output: string; }
  JSON: { input: Record<string, unknown>; output: Record<string, unknown>; }
  URL: { input: string; output: string; }
};

export type Cart = {
  __typename?: 'Cart';
  buyerIdentity: CartBuyerIdentity;
  checkoutUrl: Scalars['URL']['output'];
  cost: CartCost;
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  lines: Array<CartLine>;
  totalQuantity: Scalars['Int']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type CartBuyerIdentity = {
  __typename?: 'CartBuyerIdentity';
  countryCode?: Maybe<CountryCode>;
  email?: Maybe<Scalars['String']['output']>;
};

export type CartBuyerIdentityInput = {
  countryCode?: InputMaybe<CountryCode>;
  email?: InputMaybe<Scalars['String']['input']>;
};

export type CartCost = {
  __typename?: 'CartCost';
  subtotalAmount: MoneyV2;
  totalAmount: MoneyV2;
  totalDutyAmount?: Maybe<MoneyV2>;
  totalTaxAmount?: Maybe<MoneyV2>;
};

export type CartInput = {
  countryCode?: InputMaybe<CountryCode>;
  discountCodes?: InputMaybe<Array<Scalars['String']['input']>>;
  lines?: InputMaybe<Array<CartLineInput>>;
};

export type CartLine = {
  __typename?: 'CartLine';
  cost: CartLineCost;
  id: Scalars['ID']['output'];
  merchandise: ProductVariant;
  quantity: Scalars['Int']['output'];
};

export type CartLineCost = {
  __typename?: 'CartLineCost';
  amountPerQuantity: MoneyV2;
  subtotalAmount: MoneyV2;
  totalAmount: MoneyV2;
};

export type CartLineInput = {
  merchandiseId: Scalars['ID']['input'];
  quantity?: InputMaybe<Scalars['Int']['input']>;
};

export type CartMutationPayload = {
  __typename?: 'CartMutationPayload';
  cart?: Maybe<Cart>;
  userErrors: Array<CartUserError>;
};

export type CartUserError = {
  __typename?: 'CartUserError';
  code: Scalars['String']['output'];
  field?: Maybe<Array<Scalars['String']['output']>>;
  message: Scalars['String']['output'];
};

export type CheckoutResult = CheckoutSuccess | InsufficientInventoryError | InvalidDiscountCodeError | PaymentDeclinedError;

export type CheckoutSuccess = {
  __typename?: 'CheckoutSuccess';
  orderId: Scalars['ID']['output'];
  orderNumber: Scalars['String']['output'];
  receiptUrl: Scalars['URL']['output'];
  totalPaid: MoneyV2;
};

export enum CountryCode {
  Ca = 'CA',
  De = 'DE',
  Fr = 'FR',
  Gb = 'GB',
  Jp = 'JP',
  Us = 'US'
}

export enum CurrencyCode {
  Cad = 'CAD',
  Eur = 'EUR',
  Gbp = 'GBP',
  Jpy = 'JPY',
  Usd = 'USD'
}

export type HasMetafields = {
  metafield?: Maybe<Metafield>;
  metafields: Array<Maybe<Metafield>>;
};


export type HasMetafieldsMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


export type HasMetafieldsMetafieldsArgs = {
  identifiers: Array<HasMetafieldsIdentifier>;
};

export type HasMetafieldsIdentifier = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};

export type Image = {
  __typename?: 'Image';
  altText?: Maybe<Scalars['String']['output']>;
  height?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['ID']['output']>;
  url: Scalars['URL']['output'];
  width?: Maybe<Scalars['Int']['output']>;
};

export type InsufficientInventoryError = {
  __typename?: 'InsufficientInventoryError';
  available: Scalars['Int']['output'];
  message: Scalars['String']['output'];
  requested: Scalars['Int']['output'];
  variantId: Scalars['ID']['output'];
};

export type InvalidDiscountCodeError = {
  __typename?: 'InvalidDiscountCodeError';
  code: Scalars['String']['output'];
  message: Scalars['String']['output'];
};

export type Metafield = {
  __typename?: 'Metafield';
  id: Scalars['ID']['output'];
  key: Scalars['String']['output'];
  namespace: Scalars['String']['output'];
  parsedJson?: Maybe<Scalars['JSON']['output']>;
  type: Scalars['String']['output'];
  value: Scalars['String']['output'];
};

export type MoneyV2 = {
  __typename?: 'MoneyV2';
  amount: Scalars['Decimal']['output'];
  currencyCode: CurrencyCode;
};

export type Mutation = {
  __typename?: 'Mutation';
  cartBuyerIdentityUpdate: CartMutationPayload;
  cartCreate: CartMutationPayload;
  cartLinesAdd: CartMutationPayload;
  checkoutComplete: CheckoutResult;
};


export type MutationCartBuyerIdentityUpdateArgs = {
  buyerIdentity: CartBuyerIdentityInput;
  cartId: Scalars['ID']['input'];
};


export type MutationCartCreateArgs = {
  countryCode?: InputMaybe<CountryCode>;
  lines?: InputMaybe<Array<CartLineInput>>;
};


export type MutationCartLinesAddArgs = {
  cartId: Scalars['ID']['input'];
  lines: Array<CartLineInput>;
};


export type MutationCheckoutCompleteArgs = {
  cartId: Scalars['ID']['input'];
  discountCode?: InputMaybe<Scalars['String']['input']>;
  paymentToken: Scalars['String']['input'];
};

export type PaymentDeclinedError = {
  __typename?: 'PaymentDeclinedError';
  declineCode: Scalars['String']['output'];
  message: Scalars['String']['output'];
  retryable: Scalars['Boolean']['output'];
};

export type Product = HasMetafields & {
  __typename?: 'Product';
  descriptionHtml: Scalars['HTML']['output'];
  featuredImage?: Maybe<Image>;
  handle: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metafield?: Maybe<Metafield>;
  metafields: Array<Maybe<Metafield>>;
  priceRange: ProductPriceRange;
  tags: Array<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  variants: Array<ProductVariant>;
  vendor: Scalars['String']['output'];
};


export type ProductMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


export type ProductMetafieldsArgs = {
  identifiers: Array<HasMetafieldsIdentifier>;
};


export type ProductVariantsArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ProductPriceRange = {
  __typename?: 'ProductPriceRange';
  maxVariantPrice: MoneyV2;
  minVariantPrice: MoneyV2;
};

export type ProductVariant = HasMetafields & {
  __typename?: 'ProductVariant';
  availableForSale: Scalars['Boolean']['output'];
  compareAtPrice?: Maybe<MoneyV2>;
  id: Scalars['ID']['output'];
  image?: Maybe<Image>;
  metafield?: Maybe<Metafield>;
  metafields: Array<Maybe<Metafield>>;
  price: MoneyV2;
  quantityAvailable?: Maybe<Scalars['Int']['output']>;
  selectedOptions: Array<SelectedOption>;
  sku?: Maybe<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  weight?: Maybe<Scalars['Float']['output']>;
  weightUnit: WeightUnit;
};


export type ProductVariantMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


export type ProductVariantMetafieldsArgs = {
  identifiers: Array<HasMetafieldsIdentifier>;
};

export type Query = {
  __typename?: 'Query';
  cart?: Maybe<Cart>;
  product?: Maybe<Product>;
};


export type QueryCartArgs = {
  id: Scalars['ID']['input'];
};


export type QueryProductArgs = {
  handle: Scalars['String']['input'];
};

export type SelectedOption = {
  __typename?: 'SelectedOption';
  name: Scalars['String']['output'];
  value: Scalars['String']['output'];
};

export enum WeightUnit {
  Grams = 'GRAMS',
  Kilograms = 'KILOGRAMS',
  Ounces = 'OUNCES',
  Pounds = 'POUNDS'
}
