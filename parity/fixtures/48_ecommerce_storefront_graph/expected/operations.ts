/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type CartLineInput = {
  merchandiseId: string | number;
  quantity?: number | null | undefined;
};

export type CountryCode =
  | 'CA'
  | 'DE'
  | 'FR'
  | 'GB'
  | 'JP'
  | 'US';

export type CurrencyCode =
  | 'CAD'
  | 'EUR'
  | 'GBP'
  | 'JPY'
  | 'USD';

export type HasMetafieldsIdentifier = {
  key: string;
  namespace: string;
};

export type MoneyFieldsFragment = { amount: string, currencyCode: CurrencyCode };

export type CartSummaryFragment = { id: string, checkoutUrl: string, totalQuantity: number, buyerIdentity: { email: string | null, countryCode: CountryCode | null }, cost: { subtotalAmount: { amount: string, currencyCode: CurrencyCode }, totalAmount: { amount: string, currencyCode: CurrencyCode }, totalTaxAmount: { amount: string, currencyCode: CurrencyCode } | null }, lines: Array<{ id: string, quantity: number, merchandise: { id: string, sku: string | null, title: string, price: { amount: string, currencyCode: CurrencyCode }, selectedOptions: Array<{ name: string, value: string }> }, cost: { totalAmount: { amount: string, currencyCode: CurrencyCode } } }> };

export type ProductDetailQueryVariables = Exact<{
  handle: string;
  metaKeys: Array<HasMetafieldsIdentifier> | HasMetafieldsIdentifier;
}>;


export type ProductDetailQuery = { product: { id: string, handle: string, title: string, descriptionHtml: string, vendor: string, tags: Array<string>, featuredImage: { url: string, altText: string | null, width: number | null, height: number | null } | null, priceRange: { minVariantPrice: { amount: string, currencyCode: CurrencyCode }, maxVariantPrice: { amount: string, currencyCode: CurrencyCode } }, metafields: Array<{ namespace: string, key: string, value: string, parsedJson: Record<string, unknown> | null } | null>, variants: Array<{ id: string, sku: string | null, title: string, availableForSale: boolean, price: { amount: string, currencyCode: CurrencyCode }, compareAtPrice: { amount: string, currencyCode: CurrencyCode } | null }> } | null };

export type CreateCartWithItemsMutationVariables = Exact<{
  lines: Array<CartLineInput> | CartLineInput;
  country?: CountryCode | null | undefined;
}>;


export type CreateCartWithItemsMutation = { cartCreate: { cart: { id: string, checkoutUrl: string, totalQuantity: number, buyerIdentity: { email: string | null, countryCode: CountryCode | null }, cost: { subtotalAmount: { amount: string, currencyCode: CurrencyCode }, totalAmount: { amount: string, currencyCode: CurrencyCode }, totalTaxAmount: { amount: string, currencyCode: CurrencyCode } | null }, lines: Array<{ id: string, quantity: number, merchandise: { id: string, sku: string | null, title: string, price: { amount: string, currencyCode: CurrencyCode }, selectedOptions: Array<{ name: string, value: string }> }, cost: { totalAmount: { amount: string, currencyCode: CurrencyCode } } }> } | null, userErrors: Array<{ code: string, field: Array<string> | null, message: string }> } };

export type CompleteCheckoutMutationVariables = Exact<{
  cartId: string | number;
  paymentToken: string;
  discountCode?: string | null | undefined;
}>;


export type CompleteCheckoutMutation = { checkoutComplete:
    | { __typename: 'CheckoutSuccess', orderId: string, orderNumber: string, receiptUrl: string, totalPaid: { amount: string, currencyCode: CurrencyCode } }
    | { __typename: 'InsufficientInventoryError', variantId: string, requested: number, available: number, message: string }
    | { __typename: 'InvalidDiscountCodeError', code: string, message: string }
    | { __typename: 'PaymentDeclinedError', declineCode: string, retryable: boolean, message: string }
   };
