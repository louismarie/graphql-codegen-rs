/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
type StoryHeadline_NewsStory_Fragment = { slug: string, headline: string };

type StoryHeadline_OpinionStory_Fragment = { slug: string, headline: string };

export type StoryHeadlineFragment =
  | StoryHeadline_NewsStory_Fragment
  | StoryHeadline_OpinionStory_Fragment
;

export type OpinionCardFragment = { columnist: string, slug: string, headline: string };

export type NewsCardFragment = { location: string | null, slug: string, headline: string };

export type NewsroomFrontPageQueryVariables = Exact<{ [key: string]: never; }>;


export type NewsroomFrontPageQuery = { leadStory:
    | { __typename: 'NewsStory', location: string | null, slug: string, headline: string }
    | { __typename: 'OpinionStory', columnist: string, slug: string, headline: string }
   | null, opinion: Array<{ columnist: string, slug: string, headline: string }> };
