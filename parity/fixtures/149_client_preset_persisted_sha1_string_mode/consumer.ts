import { getFragmentData, type FragmentType } from './index';
import { GetProfileDocument, ProfileChipFragmentDoc } from './graphql';

export function formatProfile(f: FragmentType<typeof ProfileChipFragmentDoc>): string {
  return getFragmentData(ProfileChipFragmentDoc, f).displayName;
}

export const persistedId = GetProfileDocument.__meta__?.id;
