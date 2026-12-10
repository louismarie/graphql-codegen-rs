/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AuthorCardFragment = { id: string, name: string };

export type CatalogOverviewQuery_catalog_Book_author_Author = { country: string | null, id: string, name: string };

export type CatalogOverviewQuery_catalog_Book = { id: string, title: string, author: CatalogOverviewQuery_catalog_Book_author_Author };

export type CatalogOverviewQuery_catalog_Magazine = { id: string, issueNumber: number };

export type CatalogOverviewQuery_catalog =
  | CatalogOverviewQuery_catalog_Book
  | CatalogOverviewQuery_catalog_Magazine
;

export type CatalogOverviewQuery_node_Author = { id: string };

export type CatalogOverviewQuery_node_Book = { id: string };

export type CatalogOverviewQuery_node_Magazine = { id: string };

export type CatalogOverviewQuery_node =
  | CatalogOverviewQuery_node_Author
  | CatalogOverviewQuery_node_Book
  | CatalogOverviewQuery_node_Magazine
;

export type CatalogOverviewQuery_featuredBook_Book_author_Author = { name: string };

export type CatalogOverviewQuery_featuredBook_Book = { title: string, author: CatalogOverviewQuery_featuredBook_Book_author_Author };

export type CatalogOverviewQuery_Query = { catalog: Array<CatalogOverviewQuery_catalog>, node: CatalogOverviewQuery_node | null, featuredBook: CatalogOverviewQuery_featuredBook_Book | null };


export type CatalogOverviewQueryVariables = Exact<{
  id: string | number;
}>;


export type CatalogOverviewQuery = CatalogOverviewQuery_Query;
