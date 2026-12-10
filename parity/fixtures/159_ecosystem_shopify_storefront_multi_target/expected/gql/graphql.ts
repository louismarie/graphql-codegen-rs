/* eslint-disable */
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AttributeInput = {
  key: string;
  value: string;
};

export type CartBuyerIdentityInput = {
  countryCode?: CountryCode | null | undefined;
  email?: string | null | undefined;
};

export type CartInput = {
  attributes?: Array<AttributeInput> | null | undefined;
  buyerIdentity?: CartBuyerIdentityInput | null | undefined;
  lines?: Array<CartLineInput> | null | undefined;
  note?: string | null | undefined;
};

export type CartLineInput = {
  attributes?: Array<AttributeInput> | null | undefined;
  merchandiseId: string | number;
  quantity?: number | null | undefined;
};

export type CountryCode =
  | 'CA'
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

export type MediaContentType =
  | 'EXTERNAL_VIDEO'
  | 'IMAGE'
  | 'MODEL_3D'
  | 'VIDEO';

export type MoneyFieldsFragment = { amount: string, currencyCode: CurrencyCode } & { ' $fragmentName'?: 'MoneyFieldsFragment' };

export type GetStorefrontProductQueryVariables = Exact<{
  handle: string;
  metaIds: Array<HasMetafieldsIdentifier> | HasMetafieldsIdentifier;
}>;


export type GetStorefrontProductQuery = { product: { id: string, handle: string, title: string, vendor: string, availableForSale: boolean, metafields: Array<{ id: string, namespace: string, key: string, value: string, type: string } | null>, media: Array<
      | { __typename: 'MediaImage', id: string, alt: string | null, mediaContentType: MediaContentType, image: { url: string, width: number | null, height: number | null } | null }
      | { __typename: 'Video', id: string, alt: string | null, mediaContentType: MediaContentType, previewImage: { url: string } | null }
    >, variants: Array<{ id: string, sku: string | null, title: string, availableForSale: boolean, price: { ' $fragmentRefs'?: { 'MoneyFieldsFragment': MoneyFieldsFragment } }, selectedOptions: Array<{ name: string, value: string }> }> } | null };

export type CreateStorefrontCartMutationVariables = Exact<{
  input?: CartInput | null | undefined;
}>;


export type CreateStorefrontCartMutation = { cartCreate: { cart: { id: string, checkoutUrl: string, totalQuantity: number, cost: { subtotalAmount: { ' $fragmentRefs'?: { 'MoneyFieldsFragment': MoneyFieldsFragment } }, totalAmount: { ' $fragmentRefs'?: { 'MoneyFieldsFragment': MoneyFieldsFragment } } }, lines: Array<{ id: string, quantity: number, merchandise: { __typename: 'ProductVariant', id: string, title: string, price: { ' $fragmentRefs'?: { 'MoneyFieldsFragment': MoneyFieldsFragment } } } }> } | null, userErrors: Array<{ field: Array<string> | null, message: string }> } | null };

export const MoneyFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"MoneyFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"MoneyV2"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"currencyCode"}}]}}]} as unknown as DocumentNode<MoneyFieldsFragment, unknown>;
export const GetStorefrontProductDocument = {"__meta__":{"hash":"sha256:f9298a4c59d69b08d1d5794ce5fee39b5faeef8f926a7f0d6db2c92f4d84efb7"}} as unknown as DocumentNode<GetStorefrontProductQuery, GetStorefrontProductQueryVariables>;
export const CreateStorefrontCartDocument = {"__meta__":{"hash":"sha256:44c0f8d0faf0d60c963c89130f3f5cbb16578b95767e0945680970c9ffd72f30"}} as unknown as DocumentNode<CreateStorefrontCartMutation, CreateStorefrontCartMutationVariables>;