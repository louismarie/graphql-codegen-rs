import type {
  MediaCard_Book_Fragment,
  MediaCard_Podcast_Fragment,
  MediaCardFragment,
} from './operations';

export const bookCard: MediaCard_Book_Fragment = {
  __typename: 'Book',
  id: 'b1',
  title: 'GraphQL in Action',
  isbn: '978-0000000000',
};

export const podcastCard: MediaCard_Podcast_Fragment = {
  __typename: 'Podcast',
  id: 'p1',
  title: 'Systems Weekly',
  episodeCount: 42,
};

export const items: MediaCardFragment[] = [bookCard, podcastCard];
