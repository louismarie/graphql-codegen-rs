/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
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

export type MoneyChunkFragment = { amount: string, currencyCode: CurrencyCode };

export type StorefrontCartSnapshotQueryVariables = Exact<{
  cartId: string | number;
  handle: string;
  metaIds: Array<HasMetafieldsIdentifier> | HasMetafieldsIdentifier;
}>;


export type StorefrontCartSnapshotQuery = { cart: { id: string, checkoutUrl: string, totalQuantity: number, cost: { subtotalAmount: { amount: string, currencyCode: CurrencyCode }, totalAmount: { amount: string, currencyCode: CurrencyCode } }, lines: Array<{ id: string, quantity: number, merchandise: { __typename: 'ProductVariant', id: string, sku: string | null, title: string, price: { amount: string, currencyCode: CurrencyCode } } }> } | null, product: { id: string, title: string, vendor: string, metafields: Array<{ namespace: string, key: string, value: string } | null>, media: Array<
      | { __typename: 'MediaImage', id: string, alt: string | null, image: { url: string } | null }
      | { __typename: 'Video', id: string, alt: string | null, previewImage: { url: string } | null }
    > } | null };
