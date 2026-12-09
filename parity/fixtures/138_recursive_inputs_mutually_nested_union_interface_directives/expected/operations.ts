/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type ExprInput = {
  equals?: string | null | undefined;
  field: string;
  subGroup?: GroupInput | null | undefined;
};

export type GroupInput = {
  and?: Array<GroupInput> | null | undefined;
  exprs?: Array<ExprInput> | null | undefined;
  matrix?: Array<Array<GroupInput | null | undefined> | null | undefined> | null | undefined;
  not?: GroupInput | null | undefined;
  or?: Array<GroupInput> | null | undefined;
};

export type NodeId_Article_Fragment = { id: string };

export type NodeId_Bot_Fragment = { id: string };

export type NodeId_User_Fragment = { id: string };

export type NodeIdFragment =
  | NodeId_Article_Fragment
  | NodeId_Bot_Fragment
  | NodeId_User_Fragment
;

export type AuditMeta_Article_Fragment = { id: string, auditCreator: string };

export type AuditMeta_User_Fragment = { id: string, auditCreator: string };

export type AuditMetaFragment =
  | AuditMeta_Article_Fragment
  | AuditMeta_User_Fragment
;

export type ActorDetails_Bot_Fragment = { nodeId: string, botHandle: string, botOwner: { id: string, auditCreator: string } | null };

export type ActorDetails_User_Fragment = { id: string, nodeId: string, displayName: string, auditCreator: string };

export type ActorDetailsFragment =
  | ActorDetails_Bot_Fragment
  | ActorDetails_User_Fragment
;

export type FeedItemDetails_Article_Fragment = { id: string, headline: string, auditCreator: string, creator:
    | { nodeId: string, botHandle: string, botOwner: { id: string, auditCreator: string } | null }
    | { id: string, nodeId: string, displayName: string, auditCreator: string }
   };

export type FeedItemDetails_Bot_Fragment = { id: string, nodeId: string, botHandle: string, botOwner: { id: string, auditCreator: string } | null };

export type FeedItemDetails_User_Fragment = { id: string, nodeId: string, displayName: string, auditCreator: string };

export type FeedItemDetailsFragment =
  | FeedItemDetails_Article_Fragment
  | FeedItemDetails_Bot_Fragment
  | FeedItemDetails_User_Fragment
;

export type ComplexFeedQueryVariables = Exact<{
  where?: GroupInput | null | undefined;
  withMeta: boolean;
  skipActor: boolean;
}>;


export type ComplexFeedQuery = { items: Array<
    | { __typename: 'Article' } & { id: string, headline: string, auditCreator: string, creator:
        | { nodeId: string, botHandle: string, botOwner: { id: string, auditCreator: string } | null }
        | { id: string, nodeId: string, displayName: string, auditCreator: string }
       }
    | { __typename: 'Bot', id?: string, botTag?: string } & { id: string, nodeId: string, botHandle: string, botOwner: { id: string, auditCreator: string } | null }
    | { __typename: 'User' } & { directName?: string, contactEmail?: string | null } & { id: string, nodeId: string, displayName: string, auditCreator: string }
  > };

export type ComplexActorQueryVariables = Exact<{
  id: string | number;
  skipDetails: boolean;
}>;


export type ComplexActorQuery = { primaryActor:
    | { nodeId: string, botHandle: string, botOwner: { id: string, auditCreator: string } | null }
    | { id: string, nodeId: string, displayName: string, auditCreator: string }
    | Record<PropertyKey, never>
   | null };
