/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type ProductCoreFragment = { id: string, sku: string, priceCents: number };

export type ProductBySkuQueryVariables = Exact<{
  sku: string;
}>;


export type ProductBySkuQuery = { product: { id: string, sku: string, priceCents: number } | null };

export type FullCatalogQueryVariables = Exact<{ [key: string]: never; }>;


export type FullCatalogQuery = { catalog: Array<{ id: string, sku: string, priceCents: number }> };

export const ProductCoreFragmentDoc = `
    fragment ProductCore on Product {
  id
  sku
  priceCents
}
    `;
export const ProductBySkuDocument = `
    query ProductBySku($sku: String!) {
  product(sku: $sku) {
    ...ProductCore
  }
}
    fragment ProductCore on Product {
  id
  sku
  priceCents
}`;
export const FullCatalogDocument = `
    query FullCatalog {
  catalog {
    ...ProductCore
  }
}
    fragment ProductCore on Product {
  id
  sku
  priceCents
}`;
export type Requester<C = {}> = <R, V>(doc: string, vars?: V, options?: C) => Promise<R> | AsyncIterable<R>
export function getSdk<C>(requester: Requester<C>) {
  return {
    ProductBySku(variables: ProductBySkuQueryVariables, options?: C): Promise<ProductBySkuQuery> {
      return requester<ProductBySkuQuery, ProductBySkuQueryVariables>(ProductBySkuDocument, variables, options) as Promise<ProductBySkuQuery>;
    },
    FullCatalog(variables?: FullCatalogQueryVariables, options?: C): Promise<FullCatalogQuery> {
      return requester<FullCatalogQuery, FullCatalogQueryVariables>(FullCatalogDocument, variables, options) as Promise<FullCatalogQuery>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;