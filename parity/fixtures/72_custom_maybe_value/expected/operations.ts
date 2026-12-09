/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type UpdateProfileInput = {
  bio?: string | null | undefined;
  tags?: Array<string> | null | undefined;
};

export type GetProfileQueryVariables = Exact<{
  id: string | number;
}>;


export type GetProfileQuery = { profile: { id: string, bio: string | null | undefined, tags: Array<string | null | undefined> | null | undefined, scores: Array<number> | null | undefined } | null | undefined };

export type UpdateProfileMutationVariables = Exact<{
  id: string | number;
  input: UpdateProfileInput;
}>;


export type UpdateProfileMutation = { updateProfile: { id: string, bio: string | null | undefined } | null | undefined };
