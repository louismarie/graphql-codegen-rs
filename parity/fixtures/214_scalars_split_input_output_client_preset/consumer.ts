import { useFragment } from './index';
import {
  AssetSummaryFragmentDoc,
  type UploadAssetMutationVariables,
  type GetAssetQuery,
} from './graphql';

export function checkTypes(vars: UploadAssetMutationVariables, data: GetAssetQuery) {
  const bytes: Uint8Array = vars.input.payload;
  const expires: string | null | undefined = vars.input.expiresAt;
  const payloadOut: string | undefined = data.asset?.payload;
  const summary = useFragment(AssetSummaryFragmentDoc, data.asset);
  const created: Date | undefined = summary?.createdAt;
  return { bytes, expires, payloadOut, created };
}
