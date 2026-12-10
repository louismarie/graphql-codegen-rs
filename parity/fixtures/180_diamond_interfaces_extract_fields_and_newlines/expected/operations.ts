/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
type BaseNode_Article_Fragment = {
  createdAt: string,
  title: string,
  nodeId: string
};

type BaseNode_Comment_Fragment = {
  createdAt: string,
  nodeId: string
};

export type BaseNodeFragment =
  | BaseNode_Article_Fragment
  | BaseNode_Comment_Fragment
;

export type GetDiamondExtractedQuery_node_Article_parent_Article = {
  body: string,
  id: string,
  title: string
};

export type GetDiamondExtractedQuery_node_Comment_parent_Article = {
  body: string,
  id: string,
  title: string
};

export type GetDiamondExtractedQuery_node_Comment_parent_Comment = {
  text: string,
  id: string
};

export type GetDiamondExtractedQuery_node_Comment_parent =
  | GetDiamondExtractedQuery_node_Comment_parent_Article
  | GetDiamondExtractedQuery_node_Comment_parent_Comment
;

export type GetDiamondExtractedQuery_node_Article = {
  body: string,
  createdAt: string,
  title: string,
  nodeId: string,
  parent: GetDiamondExtractedQuery_node_Article_parent_Article | null
};

export type GetDiamondExtractedQuery_node_Comment = {
  text: string,
  createdAt: string,
  nodeId: string,
  parent: GetDiamondExtractedQuery_node_Comment_parent | null
};

export type GetDiamondExtractedQuery_node =
  | GetDiamondExtractedQuery_node_Article
  | GetDiamondExtractedQuery_node_Comment
;

export type GetDiamondExtractedQuery_Query = {
  node: GetDiamondExtractedQuery_node | null
};


export type GetDiamondExtractedQueryVariables = Exact<{
  id: string | number;
}>;


export type GetDiamondExtractedQuery = GetDiamondExtractedQuery_Query;
