/* eslint-disable */
import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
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

export type AssetKind =
  | 'AUDIO'
  | 'IMAGE'
  | 'VIDEO';

export type FeaturedItem = ImageAsset | VideoAsset;

export type ImageAsset = MediaAsset & {
  __typename?: 'ImageAsset';
  height: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  kind: AssetKind;
  width: Scalars['Int']['output'];
};

export type MediaAsset = {
  id: Scalars['ID']['output'];
  kind: AssetKind;
};

export type Query = {
  __typename?: 'Query';
  featured: Array<FeaturedItem>;
};

export type VideoAsset = MediaAsset & {
  __typename?: 'VideoAsset';
  durationSec: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  kind: AssetKind;
};

export interface PossibleTypesResultData {
  possibleTypes: {
    [key: string]: string[]
  }
}
const result: PossibleTypesResultData = {
  "possibleTypes": {
    "FeaturedItem": [
      "ImageAsset",
      "VideoAsset"
    ],
    "MediaAsset": [
      "ImageAsset",
      "VideoAsset"
    ]
  }
};
export default result;

export type ImageAssetKeySpecifier = ('height' | 'id' | 'kind' | 'width' | ImageAssetKeySpecifier)[];
export type ImageAssetFieldPolicy = {
	height?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	kind?: FieldPolicy<any> | FieldReadFunction<any>,
	width?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MediaAssetKeySpecifier = ('id' | 'kind' | MediaAssetKeySpecifier)[];
export type MediaAssetFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	kind?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('featured' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	featured?: FieldPolicy<any> | FieldReadFunction<any>
};
export type VideoAssetKeySpecifier = ('durationSec' | 'id' | 'kind' | VideoAssetKeySpecifier)[];
export type VideoAssetFieldPolicy = {
	durationSec?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	kind?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	ImageAsset?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | ImageAssetKeySpecifier | (() => undefined | ImageAssetKeySpecifier),
		fields?: ImageAssetFieldPolicy,
	},
	MediaAsset?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | MediaAssetKeySpecifier | (() => undefined | MediaAssetKeySpecifier),
		fields?: MediaAssetFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	VideoAsset?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | VideoAssetKeySpecifier | (() => undefined | VideoAssetKeySpecifier),
		fields?: VideoAssetFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;