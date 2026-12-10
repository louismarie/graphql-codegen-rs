/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type CredentialOneOf =
  {   apiKey: string; oauthToken?: never; sessionId?: never; }
  |  { apiKey?: never;   oauthToken: string; sessionId?: never; }
  |  { apiKey?: never; oauthToken?: never;   sessionId: string | number; };

export type VerifyCredQueryVariables = Exact<{
  cred: CredentialOneOf;
}>;


export type VerifyCredQuery = { verify: { id: string, active: boolean } | null };
