import { type GraphQLClient, type RequestOptions } from 'graphql-request';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type MediaLookupInput =
  {   externalRef: string; id?: never; slug?: never; }
  |  { externalRef?: never;   id: string | number; slug?: never; }
  |  { externalRef?: never; id?: never;   slug: string; };

export type StreamQuality =
  | 'HD'
  | 'SD'
  | 'UHD';

export type VideoTranscriptFragment = { transcript: string };

export type WatchVideoQueryVariables = Exact<{
  lookup: MediaLookupInput;
}>;


export type WatchVideoQuery = { video: { id: string, slug: string, quality: StreamQuality, chapters: Array<{ index: number, title: string }> } & ({ transcript: string } | { transcript?: never }) | null };

export const VideoTranscriptFragmentDoc = `
    fragment VideoTranscript on Video {
  transcript
}
    `;
export const WatchVideoDocument = `
    query WatchVideo($lookup: MediaLookupInput!) {
  video(lookup: $lookup) {
    id
    slug
    quality
    ...VideoTranscript @defer(label: "transcript")
    chapters @stream(initialCount: 2, label: "chapters") {
      index
      title
    }
  }
}
    fragment VideoTranscript on Video {
  transcript
}`;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    WatchVideo(variables: WatchVideoQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<WatchVideoQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<WatchVideoQuery>({ document: WatchVideoDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'WatchVideo', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;