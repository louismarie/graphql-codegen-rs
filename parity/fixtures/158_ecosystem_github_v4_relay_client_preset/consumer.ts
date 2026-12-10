import { useFragment, type FragmentType } from './index';
import { ActorBadgeFragmentDoc, GitHubGlobalSearchDocument, RepoSummaryFragmentDoc } from './graphql';

export function renderActor(f: FragmentType<typeof ActorBadgeFragmentDoc>): string {
  const actor = useFragment(ActorBadgeFragmentDoc, f);
  return actor.login;
}

export function renderRepo(f: FragmentType<typeof RepoSummaryFragmentDoc>): string {
  const repo = useFragment(RepoSummaryFragmentDoc, f);
  return repo.nameWithOwner + ' (' + renderActor(repo.owner) + ')';
}

export const searchHash = (GitHubGlobalSearchDocument as unknown as { __meta__?: { hash?: string } }).__meta__?.hash;
