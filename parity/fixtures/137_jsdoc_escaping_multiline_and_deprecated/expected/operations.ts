/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/**
 * Filter input with *\/ in description.
 * Second line.
 */
export type DocumentFilter = {
  /** @deprecated Field no longer supported */
  obsolete?: boolean | null | undefined;
  /**
   * Deprecated tag filter
   * @deprecated Use tags
   */
  oldTag?: string | null | undefined;
  /** Search query with *\/ marker */
  q?: string | null | undefined;
};

/**
 * Lifecycle state with *\/ escape.
 * Line two of enum doc.
 */
export type Lifecycle =
  /** Active state *\/ currently live */
  | 'ACTIVE'
  /** Old draft state */
  | 'LEGACY_DRAFT'
  /** Pending approval */
  | 'PENDING'
  | 'RETIRED';

export type ListDocumentsQueryVariables = Exact<{
  filter?: DocumentFilter | null | undefined;
}>;


export type ListDocumentsQuery = { documents: Array<{ id: string, title: string, oldBody: string | null, legacyFlag: boolean | null, state: Lifecycle, meta: Record<string, unknown> | null }> };
