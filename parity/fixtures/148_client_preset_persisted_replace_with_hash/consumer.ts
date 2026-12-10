import { graphql, useFragment, type FragmentType } from './index';
import { AuthorBadgeFragmentDoc, BookCardFragmentDoc, SearchCatalogDocument } from './graphql';

export function readAuthor(f: FragmentType<typeof AuthorBadgeFragmentDoc>) {
  const author = useFragment(AuthorBadgeFragmentDoc, f);
  return author.handle;
}

export function readBook(f: FragmentType<typeof BookCardFragmentDoc>) {
  const book = useFragment(BookCardFragmentDoc, f);
  return book.title + ' by ' + readAuthor(book.author);
}

export const docMeta = (SearchCatalogDocument as unknown as { __meta__?: { documentId?: string } }).__meta__?.documentId;
export const checkFn = typeof graphql;
