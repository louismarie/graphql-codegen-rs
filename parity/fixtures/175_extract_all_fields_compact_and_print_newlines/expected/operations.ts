/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type ImageInfoFragment = {
  url: string,
  width: number
};

export type StorefrontHighlightQuery_highlight_Product_hero = {
  url: string,
  width: number
};

export type StorefrontHighlightQuery_highlight_Collection = {
  id: string,
  title: string
};

export type StorefrontHighlightQuery_highlight_Product = {
  id: string,
  sku: string,
  hero: StorefrontHighlightQuery_highlight_Product_hero | null
};

export type StorefrontHighlightQuery_highlight =
  | StorefrontHighlightQuery_highlight_Collection
  | StorefrontHighlightQuery_highlight_Product
;

export type StorefrontHighlightQuery_collection_products_hero = {
  url: string
};

export type StorefrontHighlightQuery_collection_products = {
  sku: string,
  hero: StorefrontHighlightQuery_collection_products_hero | null
};

export type StorefrontHighlightQuery_collection = {
  id: string,
  title: string,
  products: Array<StorefrontHighlightQuery_collection_products>
};

export type StorefrontHighlightQuery = {
  highlight: StorefrontHighlightQuery_highlight | null,
  collection: StorefrontHighlightQuery_collection | null
};


export type StorefrontHighlightQueryVariables = Exact<{
  id: string | number;
}>;
