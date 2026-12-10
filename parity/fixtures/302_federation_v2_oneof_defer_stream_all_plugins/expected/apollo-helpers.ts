import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type ChapterKeySpecifier = ('index' | 'title' | ChapterKeySpecifier)[];
export type ChapterFieldPolicy = {
	index?: FieldPolicy<any> | FieldReadFunction<any>,
	title?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('video' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	video?: FieldPolicy<any> | FieldReadFunction<any>
};
export type VideoKeySpecifier = ('chapters' | 'id' | 'quality' | 'slug' | 'transcript' | VideoKeySpecifier)[];
export type VideoFieldPolicy = {
	chapters?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	quality?: FieldPolicy<any> | FieldReadFunction<any>,
	slug?: FieldPolicy<any> | FieldReadFunction<any>,
	transcript?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	Chapter?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | ChapterKeySpecifier | (() => undefined | ChapterKeySpecifier),
		fields?: ChapterFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	Video?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | VideoKeySpecifier | (() => undefined | VideoKeySpecifier),
		fields?: VideoFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;