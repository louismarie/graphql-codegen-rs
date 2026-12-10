import type { FetchRepoQuery } from './repos/__generated__/FetchRepo.op';
import type { StarRepoMutation } from './repos/__generated__/StarRepo.op';
import type { RepoCoreFragment } from './shared/__generated__/RepoCore.op';

export type Verified = [FetchRepoQuery, StarRepoMutation, RepoCoreFragment];
