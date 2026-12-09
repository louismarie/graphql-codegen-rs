export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type ApiMutationDto = {
  __typename?: 'Mutation';
  upgradeWorkspace: ApiWorkspaceDto;
};


export type ApiMutationUpgradeWorkspaceArgsDto = {
  id: Scalars['ID']['input'];
  tier: ApiPlanTierDto;
};

export enum ApiPlanTierDto {
  EnterpriseDto = 'ENTERPRISE',
  FreeDto = 'FREE',
  ProDto = 'PRO'
}

export type ApiQueryDto = {
  __typename?: 'Query';
  workspace?: Maybe<ApiWorkspaceDto>;
};


export type ApiQueryWorkspaceArgsDto = {
  slug: Scalars['String']['input'];
};

export type ApiWorkspaceDto = {
  __typename?: 'Workspace';
  id: Scalars['ID']['output'];
  slug: Scalars['String']['output'];
  tier: ApiPlanTierDto;
};
