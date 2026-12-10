import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type FilmKeySpecifier = ('hdr10Supported' | 'id' | 'matchScore' | 'releasedAt' | 'runtimeMinutes' | 'streamUrl' | 'title' | 'watchCount' | FilmKeySpecifier)[];
export type FilmFieldPolicy = {
	hdr10Supported?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	matchScore?: FieldPolicy<any> | FieldReadFunction<any>,
	releasedAt?: FieldPolicy<any> | FieldReadFunction<any>,
	runtimeMinutes?: FieldPolicy<any> | FieldReadFunction<any>,
	streamUrl?: FieldPolicy<any> | FieldReadFunction<any>,
	title?: FieldPolicy<any> | FieldReadFunction<any>,
	watchCount?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MediaKeySpecifier = ('hdr10Supported' | 'id' | 'matchScore' | 'releasedAt' | 'streamUrl' | 'title' | 'watchCount' | MediaKeySpecifier)[];
export type MediaFieldPolicy = {
	hdr10Supported?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	matchScore?: FieldPolicy<any> | FieldReadFunction<any>,
	releasedAt?: FieldPolicy<any> | FieldReadFunction<any>,
	streamUrl?: FieldPolicy<any> | FieldReadFunction<any>,
	title?: FieldPolicy<any> | FieldReadFunction<any>,
	watchCount?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('featuredCatalog' | 'media' | 'viewer' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	featuredCatalog?: FieldPolicy<any> | FieldReadFunction<any>,
	media?: FieldPolicy<any> | FieldReadFunction<any>,
	viewer?: FieldPolicy<any> | FieldReadFunction<any>
};
export type SeriesKeySpecifier = ('hdr10Supported' | 'id' | 'matchScore' | 'releasedAt' | 'seasons' | 'streamUrl' | 'title' | 'watchCount' | SeriesKeySpecifier)[];
export type SeriesFieldPolicy = {
	hdr10Supported?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	matchScore?: FieldPolicy<any> | FieldReadFunction<any>,
	releasedAt?: FieldPolicy<any> | FieldReadFunction<any>,
	seasons?: FieldPolicy<any> | FieldReadFunction<any>,
	streamUrl?: FieldPolicy<any> | FieldReadFunction<any>,
	title?: FieldPolicy<any> | FieldReadFunction<any>,
	watchCount?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ViewerKeySpecifier = ('id' | 'username' | 'watchlist' | ViewerKeySpecifier)[];
export type ViewerFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	username?: FieldPolicy<any> | FieldReadFunction<any>,
	watchlist?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	Film: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | FilmKeySpecifier | (() => undefined | FilmKeySpecifier),
		fields?: FilmFieldPolicy,
	},
	Media: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | MediaKeySpecifier | (() => undefined | MediaKeySpecifier),
		fields?: MediaFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	Series: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | SeriesKeySpecifier | (() => undefined | SeriesKeySpecifier),
		fields?: SeriesFieldPolicy,
	},
	Viewer: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ViewerKeySpecifier | (() => undefined | ViewerKeySpecifier),
		fields?: ViewerFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;