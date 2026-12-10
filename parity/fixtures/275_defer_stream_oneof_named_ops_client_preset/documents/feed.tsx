import { gql } from 'graphql-tag';

export const FEED_BODY = gql`
  fragment FeedBody on FeedItem {
    body
  }
`;

export const STREAM_FEED = gql`
  query StreamFeed($filter: FeedFilter!) {
    feed(filter: $filter) @stream(initialCount: 2, label: "feedItems") {
      id
      headline
      priority
      ...FeedBody @defer(label: "feedBody")
    }
  }
`;
