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
export type Requester<C = {}> = <R, V>(doc: string, vars?: V, options?: C) => Promise<R> | AsyncIterable<R>
export function getSdk<C>(requester: Requester<C>) {
  return {
    WatchVideo(variables: WatchVideoQueryVariables, options?: C): Promise<WatchVideoQuery> {
      return requester<WatchVideoQuery, WatchVideoQueryVariables>(WatchVideoDocument, variables, options) as Promise<WatchVideoQuery>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;