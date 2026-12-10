import possibleTypes, {
  type AssetKind,
  type ImageAsset,
  type TypedTypePolicies,
} from './apollo-helpers';

export const kind: AssetKind = 'VIDEO';
export const img: ImageAsset = { id: '1', kind: 'IMAGE', width: 800, height: 600 };
export const cacheConfig = {
  possibleTypes: possibleTypes.possibleTypes,
  typePolicies: {
    ImageAsset: { keyFields: ['id'] },
    VideoAsset: { keyFields: ['id'] },
  } satisfies TypedTypePolicies,
};
