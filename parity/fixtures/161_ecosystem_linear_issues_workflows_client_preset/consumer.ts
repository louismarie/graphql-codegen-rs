import { useFragment, type FragmentType } from './index';
import { GetBoardIssuesDocument, IssueRowFragmentDoc, WorkflowBadgeFragmentDoc } from './graphql';

export function issueLabel(f: FragmentType<typeof IssueRowFragmentDoc>): string {
  const issue = useFragment(IssueRowFragmentDoc, f);
  const state = useFragment(WorkflowBadgeFragmentDoc, issue.state);
  return issue.identifier + ' [' + state.name + '] ' + issue.title;
}

export const boardHash = (GetBoardIssuesDocument as unknown as { __meta__?: { persistedHash?: string } }).__meta__?.persistedHash;
