/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type EpisodeArtworkFragment = { artworkUrl: string | null };

export type WatchEpisodeQueryVariables = Exact<{
  id: string | number;
  captions: boolean;
  compact?: boolean;
}>;


export type WatchEpisodeQuery = { episode: { synopsis: string | null, title: string, transcript?: string | null, captions?: Array<{ lang: string, url: string }> } & { __typename?: 'Episode' } & { artworkUrl?: string | null } | null };
