/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type MediaBase_Photo = { id: string, url: string };

export type MediaBase_Video = { id: string, url: string };

export type MediaBase =
  | MediaBase_Photo
  | MediaBase_Video
;

export type AttachmentCard_Photo = { width: number, height: number, id: string, url: string };

export type AttachmentCard_Video = { durationSec: number, id: string, url: string };

export type AttachmentCard =
  | AttachmentCard_Photo
  | AttachmentCard_Video
;

export type AttachmentsQueryVariables = Exact<{ [key: string]: never; }>;


export type AttachmentsQueryData = { attachments: Array<
    | { width: number, height: number, id: string, url: string }
    | { durationSec: number, id: string, url: string }
  > };

export type GetMediaVariables = Exact<{
  id: string | number;
}>;


export type GetMediaData = { media:
    | { width: number, id: string, url: string }
    | { id: string, url: string }
   | null };

export type DeleteMediaMutationVariables = Exact<{
  id: string | number;
}>;


export type DeleteMediaMutationData = { deleteMedia: boolean };
